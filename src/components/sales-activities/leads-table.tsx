import { FaEllipsisH, FaEnvelope, FaPhone, FaUser } from 'react-icons/fa';

const leadsData = [
  {
    stt: 1,
    khachHang: { name: 'Nguyễn Văn A', company: 'ABC Corp' },
    lienHe: { phone: '0901234567', email: 'nguyenvana@email.c...' },
    khuVuc: 'Hà Nội',
    sanPham: { name: 'CRM Solution', desc: 'Cần giải pháp CRM cho...' },
    nguon: 'Facebook',
    giaTri: '50M VND',
    trangThai: 'Đã chuyển đổi',
    giaiDoan: 'Đã tạo deal',
    phanCong: 'Chưa phân công',
  },
  {
    stt: 2,
    khachHang: { name: 'Trần Thị B', company: 'DEF Startup' },
    lienHe: { phone: '0912345678', email: 'tranthib@email.c...' },
    khuVuc: 'TP.HCM',
    sanPham: { name: 'Marketing Automati...', desc: 'Tự động hóa marketing...' },
    nguon: 'Website',
    giaTri: '25M VND',
    trangThai: 'Đã xác định',
    giaiDoan: 'Đã gửi báo',
    phanCong: 'Chưa phân công',
  },
];

const LeadsTable = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
          <tr>
            <th scope="col" className="px-6 py-3">STT</th>
            <th scope="col" className="px-6 py-3">Khách hàng</th>
            <th scope="col" className="px-6 py-3">Liên hệ</th>
            <th scope="col" className="px-6 py-3">Khu vực</th>
            <th scope="col" className="px-6 py-3">Sản phẩm/Dịch vụ</th>
            <th scope="col" className="px-6 py-3">Nguồn</th>
            <th scope="col" className="px-6 py-3">Giá trị dự kiến</th>
            <th scope="col" className="px-6 py-3">Trạng thái</th>
            <th scope="col" className="px-6 py-3">Giai đoạn</th>
            <th scope="col" className="px-6 py-3">Phân công</th>
            <th scope="col" className="px-6 py-3">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {leadsData.map(lead => (
            <tr key={lead.stt} className="bg-white border-b">
              <td className="px-6 py-4">{lead.stt}</td>
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900">{lead.khachHang.name}</div>
                <div className="text-gray-500">{lead.khachHang.company}</div>
              </td>
              <td className="px-6 py-4">
                <div>{lead.lienHe.phone}</div>
                <div>{lead.lienHe.email}</div>
              </td>
              <td className="px-6 py-4">{lead.khuVuc}</td>
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900">{lead.sanPham.name}</div>
                <div>{lead.sanPham.desc}</div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <div className={`h-2.5 w-2.5 rounded-full ${lead.nguon === 'Facebook' ? 'bg-blue-500' : 'bg-green-500'} mr-2`}></div>
                  {lead.nguon}
                </div>
              </td>
              <td className="px-6 py-4">{lead.giaTri}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs rounded-full ${lead.trangThai === 'Đã chuyển đổi' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                  {lead.trangThai}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">
                  {lead.giaiDoan}
                </span>
              </td>
              <td className="px-6 py-4">
                <select className="border rounded-md p-1 text-xs">
                  <option>{lead.phanCong}</option>
                </select>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <FaPhone className="cursor-pointer hover:text-blue-500" />
                  <FaEnvelope className="cursor-pointer hover:text-blue-500" />
                  <FaUser className="cursor-pointer hover:text-blue-500" />
                  <FaEllipsisH className="cursor-pointer hover:text-blue-500" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsTable;
