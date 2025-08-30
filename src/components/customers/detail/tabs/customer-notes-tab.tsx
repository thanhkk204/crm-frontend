'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { Button } from '@/components/shadcn-ui/button';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { generateId } from '@/utils/record/generateId';
import { useApolloClient } from '@apollo/client';
import { Plus, Send } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';

type CustomerNotesTabProps = {
  onAddNote?: () => void;
  customer: CustomerDisplayData;
};

export default function CustomerNotesTab({
  onAddNote,
  customer,
}: CustomerNotesTabProps) {
  const { data: dataNoteList, refetch: refetchNoteList } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.NoteTarget,
    filter: {
      personId: {
        eq: customer.id,
      },
    },
    recordGqlFields: {
      note: true,
    },
  });

  // Mutation cho Note
  const { createOneRecordMutation: createNoteMutation }
    = useCreateOneRecordMutation({
      objectNameSingular: CoreObjectNameSingular.Note,
    });
  // Mutation cho NoteTarget
  const { createOneRecordMutation: createNoteTargetMutation }
    = useCreateOneRecordMutation({
      objectNameSingular: CoreObjectNameSingular.NoteTarget,
    });
  // Mutation update nội dung Note
  const { updateOneRecordMutation: updateNoteMutation }
    = useUpdateOneRecordMutation({
      objectNameSingular: CoreObjectNameSingular.Note,
    });

  // Chuẩn bị dữ liệu note từ BE
  // ...existing code...

  // State cho nội dung ghi chú mới
  const [noteContent, setNoteContent] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const apolloClient = useApolloClient();

  // Hàm xử lý tạo ghi chú mới
  const handleCreateNote = async () => {
    if (!noteContent.trim()) {
      return;
    }
    setLoading(true);
    const noteId = generateId();
    const noteTargetId = generateId();
    try {
      // 1. Tạo Note
      await apolloClient.mutate({
        mutation: createNoteMutation,
        variables: {
          input: {
            position: 'last',
            id: noteId,
          },
        },
      });
      // 2. Tạo NoteTarget
      await apolloClient.mutate({
        mutation: createNoteTargetMutation,
        variables: {
          input: {
            noteId,
            personId: customer.id,
            id: noteTargetId,
          },
        },
      });
      // 3. Update nội dung Note
      await apolloClient.mutate({
        mutation: updateNoteMutation,
        variables: {
          idToUpdate: noteId,
          input: {
            bodyV2: {
              blocknote: JSON.stringify([
                {
                  id: generateId(),
                  type: 'paragraph',
                  props: {
                    textColor: 'default',
                    backgroundColor: 'default',
                    textAlignment: 'left',
                  },
                  content: [
                    {
                      type: 'text',
                      text: noteContent,
                      styles: {},
                    },
                  ],
                  children: [],
                },
              ]),
              markdown: null,
            },
          },
        },
      });
      setNoteContent('');
      toast.success('Lưu ghi chú thành công!');
      if (onAddNote) {
        onAddNote();
      }
      // Refetch lại danh sách ghi chú
      if (refetchNoteList) {
        await refetchNoteList();
      }
    } catch (err) {
      console.error('Lưu ghi chú thất bại!', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Hiển thị danh sách ghi chú chung */}
      {Array.isArray(dataNoteList?.noteTargets?.edges)
        && dataNoteList.noteTargets.edges.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center border border-blue-200">
                  <Plus className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-900">
                    Ghi chú chung
                  </span>
                  <p className="text-xs text-gray-500">
                    {/* Hiển thị ngày cập nhật cuối cùng của note đầu tiên */}
                    {(() => {
                      const firstNote
                          = dataNoteList?.noteTargets?.edges?.[0]?.node?.note;
                      return firstNote?.updatedAt
                        ? `Cập nhật lần cuối: ${new Date(firstNote.updatedAt).toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit' })}`
                        : '';
                    })()}
                  </p>
                </div>
              </div>
              <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full border border-green-200">
                Đã lưu
              </span>
            </div>
            {/* Hiển thị từng ghi chú */}
            {dataNoteList.noteTargets.edges.map((edge) => {
              const note = edge?.node?.note;
              if (!note) {
                return null;
              }
              let noteText = '';
              if (note.bodyV2?.markdown) {
                noteText = note.bodyV2.markdown;
              } else if (note.body) {
                noteText = note.body;
              } else if (note.bodyV2?.blocknote) {
                try {
                  const blockArr = JSON.parse(note.bodyV2.blocknote);
                  noteText = blockArr?.[0]?.content?.[0]?.text || '';
                } catch {
                  noteText = '';
                }
              }
              return (
                <div
                  key={note.id}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-2"
                >
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {noteText}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Form tạo ghi chú mới với đường kẻ phân cách */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div className="p-4 border-b border-gray-200">
          <h6 className="font-medium text-gray-900 flex items-center">
            <Plus className="w-4 h-4 mr-2 text-blue-600" />
            Tạo ghi chú mới
          </h6>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label
              htmlFor="note-content"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Nội dung ghi chú
            </label>
            <Textarea
              id="note-content"
              placeholder="Nhập ghi chú về khách hàng..."
              className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={4}
              value={noteContent}
              onChange={e => setNoteContent(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center justify-end">
              <Button
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                onClick={handleCreateNote}
                disabled={loading || !noteContent.trim()}
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'Đang lưu...' : 'Lưu ghi chú'}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
