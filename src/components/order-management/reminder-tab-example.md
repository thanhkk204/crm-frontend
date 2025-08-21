 <div className="space-y-6">
        {/* Header Explanation */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Quản lý Nhắc thanh toán</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            Tính năng này giúp bạn tự động gửi nhắc thanh toán đến <strong>khách hàng</strong> (qua email/SMS)
            và thông báo cho <strong>người phụ trách</strong> để theo dõi các đơn hàng chưa thanh toán.
          </p>
        </div>

        {/* Reminder Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-red-50 to-white p-6 border border-red-100 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Đơn quá hạn</div>
                <div className="text-2xl font-bold text-red-600">{overdueOrders.length}</div>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-50 to-white p-6 border border-yellow-100 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Sắp đến hạn</div>
                <div className="text-2xl font-bold text-yellow-600">{upcomingReminders.length}</div>
              </div>
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white p-6 border border-blue-100 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Đã nhắc nhiều lần</div>
                <div className="text-2xl font-bold text-blue-600">{multipleReminders.length}</div>
              </div>
              <Bell className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-white p-6 border border-green-100 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Tổng lần nhắc</div>
                <div className="text-2xl font-bold text-green-600">
                  {orders.reduce((sum, order) => sum + order.remindersSent, 0)}
                </div>
              </div>
              <Send className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Thao tác hàng loạt</h3>

          {/* Explanation for Payment Reminders */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Bell className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-2">💡 Về tính năng nhắc thanh toán</h4>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Khi gửi nhắc thanh toán, hệ thống sẽ tự động gửi thông báo đến <strong>cả hai bên</strong>:
                </p>
                <ul className="text-sm text-blue-800 mt-2 space-y-1 ml-4">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span><strong>Khách hàng:</strong> Nhận email/SMS nhắc thanh toán với chi tiết đơn hàng và hướng dẫn thanh toán</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span><strong>Người phụ trách:</strong> Nhận thông báo để theo dõi và liên hệ khách hàng nếu cần</span>
                  </li>
                </ul>
                <div className="mt-2 text-xs text-blue-700 bg-blue-100 rounded px-2 py-1 inline-block">
                  ⏰ Lưu ý: Tránh gửi nhắc liên tục để không làm phiền khách hàng
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleBulkOperation('send_reminder')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              title="Gửi nhắc thanh toán cho khách hàng và thông báo cho người phụ trách"
            >
              <Send className="w-4 h-4" />
              <span>Gửi nhắc thanh toán tất cả</span>
            </button>
            <button
              onClick={() => handleBulkOperation('mark_paid')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <Check className="w-4 h-4" />
              <span>Đánh dấu đã thanh toán</span>
            </button>
            <button
              onClick={() => exportOrdersToCSV(overdueOrders)}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Xuất danh sách quá hạn</span>
            </button>
          </div>
        </div>

        {/* Overdue Orders */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-red-50">
            <h3 className="text-lg font-semibold text-red-800">Đơn hàng quá hạn thanh toán</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mã đơn</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tổng tiền</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quá hạn</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lần nhắc</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {overdueOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{order.orderNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">{order.customer.name}</div>
                        <div className="text-sm text-gray-500">{order.customer.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-red-600">{formatCurrency(order.total)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-red-600">
                        {order.deadline && Math.ceil((new Date().getTime() - new Date(order.deadline).getTime()) / (1000 * 60 * 60 * 24))} ngày
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        order.remindersSent >= 3 ? 'bg-red-100 text-red-800' :
                        order.remindersSent >= 2 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {order.remindersSent} lần
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setOrders(prev => prev.map(o =>
                              o.id === order.id ? { ...o, remindersSent: o.remindersSent + 1 } : o
                            ))
                            setNotification({
                              message: `Đã gửi nhắc nhở cho đơn ${order.orderNumber}`,
                              type: 'success'
                            })
                            setTimeout(() => setNotification(null), 3000)
                          }}
                          className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                          title="Gửi nhắc nhở"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                          title="Xem chi tiết"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setOrders(prev => prev.map(o =>
                              o.id === order.id ? { ...o, paymentStatus: 'paid' as const } : o
                            ))
                            setNotification({
                              message: `Đã đánh dấu đơn ${order.orderNumber} là đã thanh toán`,
                              type: 'success'
                            })
                            setTimeout(() => setNotification(null), 3000)
                          }}
                          className="p-1 text-gray-400 hover:text-purple-600 transition-colors"
                          title="Đánh dấu đã thanh toán"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Reminders */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-yellow-50">
            <h3 className="text-lg font-semibold text-yellow-800">Đơn hàng sắp đến hạn thanh toán</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mã đơn</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tổng tiền</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Còn lại</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {upcomingReminders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{order.orderNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">{order.customer.name}</div>
                        <div className="text-sm text-gray-500">{order.customer.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-yellow-600">{formatCurrency(order.total)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-yellow-600">
                        {order.deadline && calculateTimeRemaining(order.deadline)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setOrders(prev => prev.map(o =>
                              o.id === order.id ? { ...o, remindersSent: o.remindersSent + 1 } : o
                            ))
                            setNotification({
                              message: `Đã gửi nhắc nhở sớm cho đơn ${order.orderNumber}`,
                              type: 'success'
                            })
                            setTimeout(() => setNotification(null), 3000)
                          }}
                          className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                          title="Gửi nhắc nhở sớm"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                          title="Xem chi tiết"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
