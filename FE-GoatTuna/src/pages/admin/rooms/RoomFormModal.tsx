import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Room } from '@/services/roomAPI';
import { useEffect } from 'react';

interface RoomFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Room>) => void;
  initialData?: Room | null;
  isLoading?: boolean;
}

const RoomFormModal = ({ isOpen, onClose, onSubmit, initialData, isLoading }: RoomFormModalProps) => {
  const formik = useFormik({
    initialValues: {
      roomNumber: '',
      price: 0,
      area: 0,
      status: 'AVAILABLE',
      description: '',
    },
    validationSchema: Yup.object({
      roomNumber: Yup.string().required('Vui lòng nhập số phòng').max(50, 'Số phòng không vượt quá 50 ký tự'),
      price: Yup.number().required('Vui lòng nhập giá thuê').min(0, 'Giá thuê phải lớn hơn hoặc bằng 0'),
      area: Yup.number().min(0, 'Diện tích phải lớn hơn 0'),
      status: Yup.string().required('Vui lòng chọn trạng thái'),
      description: Yup.string().max(500, 'Mô tả không vượt quá 500 ký tự'),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        formik.setValues({
          roomNumber: initialData.roomNumber || '',
          price: initialData.price || 0,
          area: initialData.area || 0,
          status: initialData.status || 'AVAILABLE',
          description: initialData.description || '',
        });
      } else {
        formik.resetForm();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-surface rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest">
          <h3 className="font-display-sm text-on-surface">
            {initialData ? 'Chỉnh sửa phòng' : 'Thêm phòng mới'}
          </h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <form id="room-form" onSubmit={formik.handleSubmit} className="space-y-4">
            
            {/* Room Number */}
            <div>
              <label className="block font-label-md text-on-surface mb-1">Số phòng <span className="text-error">*</span></label>
              <input
                type="text"
                name="roomNumber"
                className={`w-full px-4 py-2 bg-surface border rounded-xl focus:outline-none focus:ring-2 transition-all ${formik.touched.roomNumber && formik.errors.roomNumber ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                placeholder="VD: P101"
                value={formik.values.roomNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.roomNumber && formik.errors.roomNumber && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.roomNumber}</p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className="block font-label-md text-on-surface mb-1">Giá thuê (VNĐ/tháng) <span className="text-error">*</span></label>
              <input
                type="number"
                name="price"
                className={`w-full px-4 py-2 bg-surface border rounded-xl focus:outline-none focus:ring-2 transition-all ${formik.touched.price && formik.errors.price ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                placeholder="VD: 3000000"
                value={formik.values.price}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.price && formik.errors.price && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.price}</p>
              )}
            </div>

            {/* Area */}
            <div>
              <label className="block font-label-md text-on-surface mb-1">Diện tích (m²)</label>
              <input
                type="number"
                name="area"
                className={`w-full px-4 py-2 bg-surface border rounded-xl focus:outline-none focus:ring-2 transition-all ${formik.touched.area && formik.errors.area ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                placeholder="VD: 25"
                value={formik.values.area}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.area && formik.errors.area && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.area}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block font-label-md text-on-surface mb-1">Trạng thái <span className="text-error">*</span></label>
              <select
                name="status"
                className={`w-full px-4 py-2 bg-surface border rounded-xl focus:outline-none focus:ring-2 transition-all appearance-none ${formik.touched.status && formik.errors.status ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="AVAILABLE">TRỐNG</option>
                <option value="OCCUPIED">ĐÃ THUÊ</option>
                <option value="MAINTENANCE">BẢO TRÌ</option>
              </select>
              {formik.touched.status && formik.errors.status && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.status}</p>
              )}
            </div>

            {/* Description / Amenities */}
            <div>
              <label className="block font-label-md text-on-surface mb-1">Mô tả & Tiện ích</label>
              <textarea
                name="description"
                rows={3}
                className={`w-full px-4 py-2 bg-surface border rounded-xl focus:outline-none focus:ring-2 transition-all resize-none ${formik.touched.description && formik.errors.description ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                placeholder="VD: Có máy lạnh, gác xép, ban công..."
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.description}</p>
              )}
            </div>
            
          </form>
        </div>

        <div className="p-4 border-t border-outline-variant/20 bg-surface-container-lowest flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl font-label-md text-on-surface-variant hover:bg-surface-container transition-colors"
            disabled={isLoading}
          >
            Hủy bỏ
          </button>
          <button
            type="submit"
            form="room-form"
            disabled={isLoading || !formik.isValid}
            className="px-5 py-2.5 rounded-xl font-label-md bg-primary text-on-primary hover:bg-primary/90 transition-colors shadow-soft-focus disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading && <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>}
            {initialData ? 'Cập nhật' : 'Tạo mới'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomFormModal;
