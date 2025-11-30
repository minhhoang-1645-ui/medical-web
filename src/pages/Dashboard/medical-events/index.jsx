import React, { useState } from 'react';
import EventList from './EventList';
import EventDetails from './EventDetails';
import EventForm from './EventForm';
import mockEvents from './mockEvents';

export default function MedicalEventsPage() {
  const [events, setEvents] = useState(mockEvents);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editEvent, setEditEvent] = useState(null);

  const handleAdd = () => {
    setEditEvent(null);
    setShowForm(true);
  };
  const handleEdit = (ev) => {
    setEditEvent(ev);
    setShowForm(true);
  };
  const handleDelete = (ev) => {
    if (window.confirm('Delete this event?')) {
      setEvents(events.filter(e => e.id !== ev.id));
      setSelected(null);
    }
  };
  const handleSave = (form) => {
    if (editEvent) {
      setEvents(events.map(e => e.id === editEvent.id ? { ...editEvent, ...form } : e));
    } else {
      setEvents([...events, { ...form, id: Date.now(), participants: [], attachments: [] }]);
    }
    setShowForm(false);
    setEditEvent(null);
  };
  const handleExport = () => {
    alert('Exporting report... (demo)');
  };
  const handleView = (ev) => setSelected(ev);
  const handleBack = () => setSelected(null);

  return (
    <div className="max-w-5xl mx-auto py-8">
      {!selected && !showForm && (
        <EventList
          events={events}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onExport={handleExport}
          onView={handleView}
        />
      )}
      {selected && !showForm && (
        <EventDetails
          event={selected}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onBack={handleBack}
        />
      )}
      {showForm && (
        <EventForm
          event={editEvent}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
} 