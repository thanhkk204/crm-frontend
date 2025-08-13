'use client';

import type { OrderState, PaymentMethod } from '@/types/order';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { ORDER_STATE_LABELS } from '@/types/order';
import { Building2, Calendar, Eye, Mail, MessageSquare, Phone, Send, User } from 'lucide-react';
import { useState } from 'react';

type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  product: string;
  totalAmount: string;
  status: OrderState;
  paymentStatus: PaymentMethod;
  orderDate: string;
  dueDate: string;
  note: string;
};

type OrderDetailDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
};

export default function OrderDetailDialog({
  open,
  onOpenChange,
  order,
}: OrderDetailDialogProps) {
  const [noteText, setNoteText] = useState('');
  const [messageText, setMessageText] = useState('');

  if (!order) {
    return null;
  }

  // Mock data for demonstration - in real app, this would come from API
  const orderDetails = {
    customerEmail: order.customerEmail,
    customerCompany: 'ABC Corp',
    subtotal: 8000000,
    discount: 800000,
    vat: 720000,
    total: 7920000,
    paymentMethod: 'Transfer',
    isOverdue: order.dueDate === 'Quá hạn',
    products: [
      {
        name: 'Gói Tư Vấn CRM - Nâng cao',
        code: 'CRM-001',
        category: 'Tư vấn',
        price: 8000000,
        quantity: 1,
        total: 8000000,
        note: 'Khách yêu cầu tư vấn online',
      },
    ],
    notes: [
      {
        id: 1,
        content: 'Khách hàng yêu cầu gửi hợp đồng qua Zalo',
        author: 'Nguyễn Sales Manager',
        time: '10:30:00 11/6/2025',
      },
    ],
    messages: [
      {
        id: 1,
        content: 'Chào anh, em muốn mua gói tư vấn CRM nâng cao',
        author: 'Nguyễn Văn A',
        time: '09:00:00 11/6/2025',
        type: 'customer',
      },
    ],
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="5xl" className="max-w-6xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Chi tiết đơn hàng
          </DialogTitle>
          <div className="text-sm text-gray-500">{order.orderNumber}</div>
        </DialogHeader>

        <DialogBody>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <Eye size={16} />
                Tổng quan
              </TabsTrigger>
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Calendar size={16} />
                Sản phẩm
              </TabsTrigger>
              <TabsTrigger value="notes" className="flex items-center gap-2">
                <MessageSquare size={16} />
                Ghi chú
              </TabsTrigger>
              <TabsTrigger value="messages" className="flex items-center gap-2">
                <Send size={16} />
                Tin nhắn
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <Calendar size={16} />
                Lịch sử
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Thông tin đơn hàng */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Thông tin đơn hàng</h3>
                    <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                      Cập nhật trạng thái
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Số đơn hàng:</span>
                      <span className="font-medium">{order.orderNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Trạng thái:</span>
                      <Badge className="bg-blue-100 text-blue-600">
                        {ORDER_STATE_LABELS[order.status]}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Thanh toán:</span>
                      <Badge className="bg-red-100 text-red-600">
                        Chưa thanh toán
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phương thức:</span>
                      <span className="font-medium">{orderDetails.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tổng tiền:</span>
                      <span className="font-semibold text-blue-600 text-lg">
                        {formatCurrency(orderDetails.total)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Thời hạn:</span>
                      <span className={`font-medium ${orderDetails.isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
                        {orderDetails.isOverdue ? 'Quá hạn' : order.dueDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Thông tin khách hàng */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Thông tin khách hàng</h3>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <User size={16} className="text-gray-500" />
                      <span className="font-medium">{order.customerName}</span>
                      <Badge className="bg-purple-100 text-purple-600 text-xs">VIP</Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={16} className="text-gray-500" />
                      <span>{order.customerPhone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail size={16} className="text-gray-500" />
                      <span>{orderDetails.customerEmail}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Building2 size={16} className="text-gray-500" />
                      <span>{orderDetails.customerCompany}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nhãn và Actions */}
              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium mb-2">Nhãn</h4>
                    <div className="flex gap-2">
                      <Badge className="bg-blue-100 text-blue-600">VIP</Badge>
                      <Badge className="bg-gray-100 text-gray-600">Khẩn cấp</Badge>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <MessageSquare size={16} className="mr-1" />
                      Gửi tin nhắn
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send size={16} className="mr-1" />
                      Gắn hóa đơn
                    </Button>
                    <Button variant="outline" size="sm">
                      <Calendar size={16} className="mr-1" />
                      Gắn nhãn
                    </Button>
                    <Button variant="destructive" size="sm">
                      Hoãn/Hủy
                    </Button>
                  </div>
                </div>
              </div>

              {/* Đề xuất bán thêm */}
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-medium mb-4 flex items-center gap-2">
                  <span className="text-blue-500">⚡</span>
                  Đề xuất bán thêm
                </h4>

                <div className="space-y-3">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-blue-900">Nâng cấp (Upsell)</h5>
                        <p className="text-sm text-blue-700 mt-1">Gói Tư Vấn CRM</p>
                        <p className="text-sm text-blue-600">{formatCurrency(5000000)}</p>
                      </div>
                      <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                        Đề xuất
                      </Button>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-medium text-green-900">Sản phẩm bổ sung (Cross-sell)</h5>
                        <p className="text-sm text-green-700 mt-1">Phần Mềm ERP</p>
                        <p className="text-sm text-green-600">{formatCurrency(15000000)}</p>
                      </div>
                      <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                        Đề xuất
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Chi tiết sản phẩm</h3>

                {orderDetails.products.map((product, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{product.name}</h4>
                        <p className="text-sm text-gray-600">
                          Mã:
                          {product.code}
                          {' '}
                          | Danh mục:
                          {product.category}
                        </p>
                        {product.note && (
                          <p className="text-sm text-blue-600 mt-1">
                            <span className="text-orange-500">🔗</span>
                            {' '}
                            {product.note}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          {formatCurrency(product.price)}
                          {' '}
                          x
                          {' '}
                          {product.quantity}
                        </p>
                        <p className="text-lg font-bold text-blue-600">{formatCurrency(product.total)}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Tổng kết */}
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Tạm tính:</span>
                    <span>{formatCurrency(orderDetails.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Giảm giá:</span>
                    <span>
                      -
                      {formatCurrency(orderDetails.discount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thuế VAT:</span>
                    <span>{formatCurrency(orderDetails.vat)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Tổng cộng:</span>
                    <span className="text-blue-600">{formatCurrency(orderDetails.total)}</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="notes" className="mt-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Ghi chú</h3>

                <div className="space-y-4">
                  <Textarea
                    placeholder="Thêm ghi chú mới..."
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">0/500 ký tự</span>
                    <Button size="sm" className="bg-gray-500 hover:bg-gray-600 text-white">
                      <Send size={16} className="mr-1" />
                      Gửi
                    </Button>
                  </div>
                </div>

                {/* Danh sách ghi chú */}
                <div className="space-y-3">
                  {orderDetails.notes.map(note => (
                    <div key={note.id} className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm">{note.content}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        <User size={12} />
                        <span>{note.author}</span>
                        <span>•</span>
                        <span>{note.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="messages" className="mt-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Tin nhắn Zalo/Facebook</h3>

                <div className="space-y-4">
                  <Textarea
                    placeholder="Nhập tin nhắn gửi cho khách hàng..."
                    value={messageText}
                    onChange={e => setMessageText(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <div className="flex justify-end">
                    <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                      <Send size={16} className="mr-1" />
                      Gửi
                    </Button>
                  </div>
                </div>

                {/* Danh sách tin nhắn */}
                <div className="space-y-3">
                  {orderDetails.messages.map(message => (
                    <div key={message.id} className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm">{message.content}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                        <User size={12} />
                        <span>{message.author}</span>
                        <span>•</span>
                        <span>{message.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Lịch sử</h3>
                <p className="text-gray-500">Chức năng lịch sử đang được phát triển...</p>
              </div>
            </TabsContent>
          </Tabs>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
