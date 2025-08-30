'use client';

import { Edit, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';

type OrderNotesTabProps = {
  orderDetails: any;
  newNote: string;
  onNewNoteChange: (value: string) => void;
  onAddNote: () => void;
};

export const OrderNotesTab = ({
  orderDetails,
  newNote,
  onNewNoteChange,
  onAddNote,
}: OrderNotesTabProps) => {
  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Ghi chú</h3>
      </div>

      {/* Add Note */}
      <div className="border border-gray-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <textarea
            value={newNote}
            onChange={e => onNewNoteChange(e.target.value)}
            placeholder="Thêm ghi chú mới..."
            rows={3}
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
            maxLength={500}
          />
          <Button onClick={onAddNote} disabled={!newNote.trim()} size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="mt-1 text-xs text-gray-500">
          {newNote.length}
          /500 ký tự
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-3">
        {orderDetails.notes.map((note: any) => (
          <div key={note.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm text-gray-900">{note.content}</div>
                <div className="text-xs text-gray-500 mt-2">
                  {note.type === 'customer_request' && '👤 Yêu cầu khách hàng'}
                  {note.type === 'internal' && '📝 Ghi chú nội bộ'}
                  {note.type === 'system' && '🤖 Hệ thống'}
                  {' • '}
                  {note.createdBy}
                  {' '}
                  •
                  {new Date(note.createdAt).toLocaleString('vi-VN')}
                </div>
              </div>
              {note.isEditable && (
                <div className="flex items-center space-x-1">
                  <button className="p-1 text-gray-400 hover:text-blue-600">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
