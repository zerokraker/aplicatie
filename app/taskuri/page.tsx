"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Plus,
  User,
  Calendar
} from 'lucide-react';

interface Task {
  id: number;
  titlu: string;
  descriere: string;
  prioritate: 'scazuta' | 'medie' | 'ridicata';
  status: 'nou' | 'in_progres' | 'finalizat';
  asignatLa: string;
  dataCreare: string;
  dataLimita: string;
  createdBy: string;
  necesitaPoza: boolean;
  pozaFinalizare?: string;
}

const TaskuriPage = () => {
  const { user } = useAuth();
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('toate');
  
  const [newTask, setNewTask] = useState({
    titlu: '',
    descriere: '',
    prioritate: 'medie',
    asignatLa: '',
    dataLimita: '',
    necesitaPoza: false
  });
  
  const [taskuri, setTaskuri] = useState<Task[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch('/api/taskuri');
        if (!res.ok) {
          console.error('Eroare la încărcarea taskurilor');
          return;
        }
        const data = await res.json();
        setTaskuri(data);
      } catch (error) {
        console.error('Eroare la încărcarea taskurilor', error);
      }
    };

    fetchTasks();
  }, []);

  const getPriorityColor = (prioritate: Task['prioritate']) => {
    switch (prioritate) {
      case 'scazuta': return 'bg-green-100 text-green-800';
      case 'medie': return 'bg-yellow-100 text-yellow-800';
      case 'ridicata': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityIcon = (prioritate: Task['prioritate']) => {
    switch (prioritate) {
      case 'scazuta': return <Clock size={16} />;
      case 'medie': return <AlertTriangle size={16} />;
      case 'ridicata': return <AlertTriangle size={16} className="text-red-500" />;
      default: return null;
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'nou': return 'bg-blue-100 text-blue-800';
      case 'in_progres': return 'bg-orange-100 text-orange-800';
      case 'finalizat': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'nou': return <Clock size={16} />;
      case 'in_progres': return <AlertTriangle size={16} />;
      case 'finalizat': return <CheckCircle size={16} />;

      default: return null;
    }
  };

  const getStatusText = (status: Task['status']) => {
    switch (status) {
      case 'nou': return 'Nou';
      case 'in_progres': return 'În progres';
      case 'finalizat': return 'Finalizat';
      default: return status;
    }
  };

  const getPriorityText = (prioritate: Task['prioritate']) => {
    switch (prioritate) {
      case 'scazuta': return 'Scăzută';
      case 'medie': return 'Medie';
      case 'ridicata': return 'Ridicată';
      default: return prioritate;
    }
  };

  const handleAddTask = async () => {
    if (!newTask.titlu || !newTask.descriere || !newTask.asignatLa || !newTask.dataLimita) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    try {
      const res = await fetch('/api/taskuri', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newTask,
          createdBy: user?.nume || 'Manager',
        }),
      });

      if (!res.ok) {
        alert('A apărut o eroare la salvarea taskului');
        return;
      }

      const task: Task = await res.json();
      setTaskuri(prev => [...prev, task]);
      setNewTask({ titlu: '', descriere: '', prioritate: 'medie', asignatLa: '', dataLimita: '', necesitaPoza: false });
      setIsAddTaskOpen(false);
    } catch (error) {
      console.error(error);
      alert('A apărut o eroare la salvarea taskului');
    }
  };

  const updateTaskStatus = async (taskId: number, newStatus: Task['status'], pozaFinalizare?: string) => {
    try {
      const res = await fetch('/api/taskuri', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: taskId,
          status: newStatus,
          ...(pozaFinalizare && { pozaFinalizare }),
        }),
      });

      if (!res.ok) {
        alert('Nu am putut actualiza statusul taskului');
        return;
      }

      const updated: Task = await res.json();

      setTaskuri(prev =>
        prev.map(task =>
          task.id === taskId
            ? {
                ...task,
                status: updated.status,
                ...(updated.pozaFinalizare && { pozaFinalizare: updated.pozaFinalizare }),
              }
            : task
        )
      );
    } catch (error) {
      console.error(error);
      alert('Nu am putut actualiza statusul taskului');
    }
  };

  const handlePhotoUpload = (taskId: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      updateTaskStatus(taskId, 'finalizat', fileUrl);
    }
  };

  const filteredTasks = taskuri.filter(task => {
    if (filterStatus === 'toate') return true;
    return task.status === filterStatus;
  });

  const taskuriNoi = taskuri.filter(t => t.status === 'nou').length;
  const taskuriInProgres = taskuri.filter(t => t.status === 'in_progres').length;
  const taskuriFinalizate = taskuri.filter(t => t.status === 'finalizat').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Header title="Taskuri Zilnice" />
      
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Statistică */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{taskuriNoi}</div>
              <div className="text-sm text-gray-600">Noi</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{taskuriInProgres}</div>
              <div className="text-sm text-gray-600">În progres</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{taskuriFinalizate}</div>
              <div className="text-sm text-gray-600">Finalizate</div>
            </CardContent>
          </Card>
        </div>

        {/* Filtre */}
        <div className="mb-6">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Filtrează după status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="toate">Toate taskurile</SelectItem>
              <SelectItem value="nou">Noi</SelectItem>
              <SelectItem value="in_progres">În progres</SelectItem>
              <SelectItem value="finalizat">Finalizate</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Buton Adăugare Task */}
        <div className="flex justify-end mb-4">
          <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus size={16} />
                Adaugă Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adaugă un task nou</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="titlu">Titlu</Label>
                  <Input
                    id="titlu"
                    value={newTask.titlu}
                    onChange={(e) => setNewTask(prev => ({ ...prev, titlu: e.target.value }))}
                    placeholder="Ex: Curățenie bucătărie"
                  />
                </div>
                <div>
                  <Label htmlFor="descriere">Descriere</Label>
                  <Input
                    id="descriere"
                    value={newTask.descriere}
                    onChange={(e) => setNewTask(prev => ({ ...prev, descriere: e.target.value }))}
                    placeholder="Detalii task"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Prioritate</Label>
                    <Select
                      value={newTask.prioritate}
                      onValueChange={(value) => setNewTask(prev => ({ ...prev, prioritate: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selectează prioritatea" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scazuta">Scăzută</SelectItem>
                        <SelectItem value="medie">Medie</SelectItem>
                        <SelectItem value="ridicata">Ridicată</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dataLimita">Data limită</Label>
                    <Input
                      id="dataLimita"
                      type="date"
                      value={newTask.dataLimita}
                      onChange={(e) => setNewTask(prev => ({ ...prev, dataLimita: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="asignatLa">Asignat la</Label>
                  <Input
                    id="asignatLa"
                    value={newTask.asignatLa}
                    onChange={(e) => setNewTask(prev => ({ ...prev, asignatLa: e.target.value }))}
                    placeholder="Numele angajatului"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="necesitaPoza"
                    checked={newTask.necesitaPoza}
                    onChange={(e) => setNewTask(prev => ({ ...prev, necesitaPoza: e.target.checked }))}
                    className="rounded"
                  />
                  <Label htmlFor="necesitaPoza" className="text-sm">
                    Task necesită poză pentru finalizare
                  </Label>
                </div>
                <div className="flex flex-col sm:flex-row justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddTaskOpen(false)}>
                    Anulează
                  </Button>
                  <Button onClick={handleAddTask}>
                    Salvează task
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Lista de taskuri */}
        <div className="space-y-4">
          {filteredTasks.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-500">Nu există taskuri pentru filtrul selectat</p>
              </CardContent>
            </Card>
          )}

          {filteredTasks.map((task) => (
            <Card key={task.id} className="border-l-4" >
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {task.titlu}
                  </CardTitle>
                  <p className="text-sm text-gray-500 mt-1">{task.descriere}</p>
                  <div className="flex flex-wrap gap-2 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Creat: {task.dataCreare}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Limită: {task.dataLimita || '-'}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={14} />
                      Asignat: {task.asignatLa}
                    </span>
                    <span className="flex items-center gap-1">
                      Creat de: {task.createdBy}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge className={getPriorityColor(task.prioritate)}>
                    {getPriorityIcon(task.prioritate)}
                    <span className="ml-1">{getPriorityText(task.prioritate)}</span>
                  </Badge>
                  <Badge className={getStatusColor(task.status)}>
                    {getStatusIcon(task.status)}
                    <span className="ml-1">{getStatusText(task.status)}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-sm text-gray-600">
                  {task.necesitaPoza && (
                    <p className="flex items-center gap-1">
                      <AlertTriangle size={14} className="text-orange-500" />
                      Acest task necesită poză pentru finalizare
                    </p>
                  )}
                  {task.pozaFinalizare && (
                    <div className="mt-2">
                      <p className="text-xs text-gray-500 mb-1">Poză încărcată la finalizare:</p>
                      <img
                        src={task.pozaFinalizare}
                        alt="Poză finalizare task"
                        className="max-h-40 rounded-lg border"
                      />
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {task.status === 'nou' && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateTaskStatus(task.id, 'in_progres')}
                      >
                        Pornire task
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateTaskStatus(task.id, 'finalizat')}
                      >
                        Marchează ca finalizat
                      </Button>
                    </>
                  )}
                  {task.status === 'in_progres' && (
                    <>
                      {task.necesitaPoza && (
                        <div>
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoUpload(task.id, e)}
                          />
                        </div>
                      )}
                      {!task.necesitaPoza && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateTaskStatus(task.id, 'finalizat')}
                        >
                          Marchează ca finalizat
                        </Button>
                      )}
                    </>
                  )}
                  {task.status === 'finalizat' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateTaskStatus(task.id, 'nou')}
                    >
                      Resetează task
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskuriPage;
