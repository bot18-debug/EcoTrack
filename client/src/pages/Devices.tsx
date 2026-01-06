import React, { useState, useEffect } from 'react';
import { deviceService, consumptionService } from '../services/services';
import '../styles/devices.css';

interface Device {
  _id: string;
  name: string;
  type: string;
  powerRating: number;
  status: 'on' | 'off';
}

export default function Devices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [newDevice, setNewDevice] = useState({ name: '', type: '', powerRating: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    try {
      const res = await deviceService.getDevices();
      setDevices(res.data);
    } catch (err) {
      setError('Failed to fetch devices');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDevice.name || !newDevice.type || !newDevice.powerRating) {
      setError('All fields are required');
      return;
    }
    try {
      await deviceService.createDevice({
        name: newDevice.name,
        type: newDevice.type,
        powerRating: parseFloat(newDevice.powerRating),
      });
      setNewDevice({ name: '', type: '', powerRating: '' });
      fetchDevices();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add device');
    }
  };

  const handleToggleStatus = async (device: Device) => {
    try {
      const newStatus = device.status === 'on' ? 'off' : 'on';
      await deviceService.updateDevice(device._id, { status: newStatus });

      // Log consumption if turning off
      if (newStatus === 'off' && device.status === 'on') {
        const energyUsed = (device.powerRating * 1) / 1000; // 1 hour in kWh
        await consumptionService.logConsumption({
          deviceId: device._id,
          energyUsed,
          duration: 60,
        });
      }

      fetchDevices();
    } catch (err) {
      setError('Failed to update device');
    }
  };

  const handleDeleteDevice = async (id: string) => {
    try {
      await deviceService.deleteDevice(id);
      fetchDevices();
    } catch (err) {
      setError('Failed to delete device');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="devices-container">
      <h1>My Devices</h1>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card add-device-form">
        <h3>Add New Device</h3>
        <form onSubmit={handleAddDevice}>
          <div className="form-group">
            <label>Device Name</label>
            <input
              type="text"
              value={newDevice.name}
              onChange={(e) => setNewDevice({ ...newDevice, name: e.target.value })}
              placeholder="e.g., Living Room AC"
            />
          </div>
          <div className="form-group">
            <label>Device Type</label>
            <input
              type="text"
              value={newDevice.type}
              onChange={(e) => setNewDevice({ ...newDevice, type: e.target.value })}
              placeholder="e.g., Air Conditioner"
            />
          </div>
          <div className="form-group">
            <label>Power Rating (Watts)</label>
            <input
              type="number"
              value={newDevice.powerRating}
              onChange={(e) => setNewDevice({ ...newDevice, powerRating: e.target.value })}
              placeholder="e.g., 2500"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Add Device
          </button>
        </form>
      </div>

      <div className="devices-grid">
        {devices.map((device) => (
          <div key={device._id} className="card device-card">
            <h3>{device.name}</h3>
            <p>Type: {device.type}</p>
            <p>Power Rating: {device.powerRating}W</p>
            <p>Status: <span className={`status ${device.status}`}>{device.status.toUpperCase()}</span></p>
            <div className="device-actions">
              <button
                className="btn btn-secondary"
                onClick={() => handleToggleStatus(device)}
              >
                {device.status === 'on' ? 'Turn Off' : 'Turn On'}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDeleteDevice(device._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
