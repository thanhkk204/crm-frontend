'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

type OrderModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function OrderCreationModal({ open, onOpenChange }: OrderModalProps) {
  const [customer, setCustomer] = useState('');
  const [status, setStatus] = useState('nhap');
  const [paymentMethod, setPaymentMethod] = useState('chuyen-khoan');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('1');

  const handleClose = () => {
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    // Handle save draft logic
    console.warn('Saving draft...');
    onOpenChange(false);
  };

  const handleCreateOrder = () => {
    // Handle create order logic
    console.warn('Creating order...');
    onOpenChange(false);
  };

  const handleAddProduct = () => {
    // Handle add product logic
    console.warn('Adding product:', selectedProduct, 'Quantity:', quantity);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-lg font-medium">Tạo đơn hàng mới</DialogTitle>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleClose}>
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Customer Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customer" className="text-sm font-medium">
                  Khách hàng
                  {' '}
                  <span className="text-red-500">*</span>
                </Label>
                <Select value={customer} onValueChange={setCustomer}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn khách hàng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer1">Khách hàng 1</SelectItem>
                    <SelectItem value="customer2">Khách hàng 2</SelectItem>
                    <SelectItem value="customer3">Khách hàng 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-600">Cài đặt đơn hàng</Label>
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-sm">
                      Trạng thái
                    </Label>
                    <Select value={status} onValueChange={setStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nhap">Nhập</SelectItem>
                        <SelectItem value="cho-xac-nhan">Chờ xác nhận</SelectItem>
                        <SelectItem value="dang-xu-ly">Đang xử lý</SelectItem>
                        <SelectItem value="hoan-thanh">Hoàn thành</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payment" className="text-sm">
                    Phương thức thanh toán
                  </Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tien-mat">Tiền mặt</SelectItem>
                      <SelectItem value="chuyen-khoan">Chuyển khoản</SelectItem>
                      <SelectItem value="tra-gop">Trả góp</SelectItem>
                      <SelectItem value="momo">Momo</SelectItem>
                      <SelectItem value="tuy-chinh">Tùy chỉnh</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Add Products Section */}
            <div className="space-y-4">
              <Label className="text-base font-medium">Thêm sản phẩm</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="product" className="text-sm">
                    Sản phẩm
                  </Label>
                  <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn sản phẩm" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="product1">Sản phẩm 1</SelectItem>
                      <SelectItem value="product2">Sản phẩm 2</SelectItem>
                      <SelectItem value="product3">Sản phẩm 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity" className="text-sm">
                    Số lượng
                  </Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    min="1"
                  />
                </div>

                <Button variant="secondary" onClick={handleAddProduct} className="bg-gray-200 hover:bg-gray-300">
                  <Plus className="h-4 w-4 mr-1" />
                  Thêm
                </Button>
              </div>
            </div>

            {/* Quick Order Info */}
            <div className="text-sm text-gray-600 pt-4">Tạo đơn nhanh từ tin nhắn Zalo/Facebook</div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={handleCancel}>
                Hủy
              </Button>
              <Button variant="outline" onClick={handleSaveDraft}>
                Lưu nháp
              </Button>
              <Button onClick={handleCreateOrder} className="bg-blue-600 hover:bg-blue-700">
                Tạo đơn hàng
              </Button>
            </div>
          </div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
