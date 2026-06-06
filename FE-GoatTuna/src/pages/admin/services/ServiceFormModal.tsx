import { useFormik } from 'formik';
import * as Yup from 'yup';
import { UtilityService } from '@/services/utilityServiceAPI';
import { useEffect } from 'react';

interface ServiceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<UtilityService>) => void;
  initialData?: UtilityService | null;
  isLoading?: boolean;
}

const ServiceFormModal = ({ isOpen, onClose, onSubmit, initialData, isLoading }: ServiceFormModalProps) => {
  const formik = useFormik({
    initialValues: {
      name: '',
      unitPrice: 0,
      unit: 'kWh',
      description: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Vui lòng nhập tên dịch vụ').max(100, 'Tên không vượt quá 100 ký tự'),
      unitPrice: Yup.number().required('Vui lòng nhập đơn giá').min(0, 'Đơn giá phải lớn hơn hoặc bằng 0'),
      unit: Yup.string().required('Vui lòng chọn đơn vị tính'),
      description: Yup.string().max(255, 'Mô tả không vượt quá 255 ký tự'),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        formik.setValues({
          name: initialData.name || '',
          unitPrice: initialData.unitPrice || 0,
          unit: initialData.unit || 'kWh',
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
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container">
               <span className="material-symbols-outlined">{initialData ? 'price_change' : 'add_circle'}</span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {initialData ? 'Cập nhật giá dịch vụ' : 'Thêm dịch vụ mới'}
              </h3>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <form id="service-form" onSubmit={formik.handleSubmit} className="space-y-4">
            
            {/* Service Name */}
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Tên dịch vụ <span className="text-error">*</span></label>
              <input
                type="text"
                name="name"
                className={`w-full px-4 py-2 bg-surface-container-low border rounded-xl focus:outline-none focus:ring-2 transition-all ${formik.touched.name && formik.errors.name ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                placeholder="VD: Điện sinh hoạt"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.name}</p>
              )}
            </div>

            <div className="flex gap-4">
              {/* Unit Price */}
              <div className="flex-1">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Đơn giá mới (VNĐ) <span className="text-error">*</span></label>
                <input
                  type="number"
                  name="unitPrice"
                  className={`w-full px-4 py-2 bg-surface-container-low border rounded-xl focus:outline-none focus:ring-2 transition-all ${formik.touched.unitPrice && formik.errors.unitPrice ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                  placeholder="VD: 3500"
                  value={formik.values.unitPrice}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.unitPrice && formik.errors.unitPrice && (
                  <p className="mt-1 font-body-sm text-error">{formik.errors.unitPrice}</p>
                )}
              </div>

              {/* Unit */}
              <div className="w-1/3">
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Đơn vị tính <span className="text-error">*</span></label>
                <select
                  name="unit"
                  className={`w-full px-4 py-2 bg-surface-container-low border rounded-xl focus:outline-none focus:ring-2 transition-all appearance-none ${formik.touched.unit && formik.errors.unit ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                  value={formik.values.unit}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                >
                  <option value="kWh">kWh</option>
                  <option value="m3">m³</option>
                  <option value="nguoi">Người</option>
                  <option value="phong">Phòng</option>
                  <option value="chiec">Chiếc</option>
                  <option value="lan">Lần</option>
                </select>
                {formik.touched.unit && formik.errors.unit && (
                  <p className="mt-1 font-body-sm text-error">{formik.errors.unit}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Mô tả chi tiết</label>
              <textarea
                name="description"
                rows={3}
                className={`w-full px-4 py-2 bg-surface-container-low border rounded-xl focus:outline-none focus:ring-2 transition-all resize-none ${formik.touched.description && formik.errors.description ? 'border-error focus:ring-error/20' : 'border-outline-variant focus:border-primary focus:ring-primary/20'}`}
                placeholder="Mô tả về dịch vụ này..."
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="mt-1 font-body-sm text-error">{formik.errors.description}</p>
              )}
            </div>

            {/* Info Box */}
            <div className="bg-tertiary-container/10 border border-tertiary-container/20 p-4 rounded-xl flex gap-3 mt-4">
              <span className="material-symbols-outlined text-tertiary-container">info</span>
              <p className="font-body-sm text-body-sm text-tertiary-container leading-relaxed">
                <strong className="font-semibold">Lưu ý quan trọng:</strong> Mức giá này chỉ áp dụng cho các hóa đơn tạo sau thời điểm cập nhật. Các hóa đơn cũ sẽ giữ nguyên giá.
              </p>
            </div>
            
          </form>
        </div>

        <div className="p-4 border-t border-outline-variant/20 bg-surface-container-lowest flex flex-col-reverse sm:flex-row justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-label-md bg-surface border border-outline-variant text-on-surface-variant hover:bg-surface-variant transition-colors"
            disabled={isLoading}
          >
            Hủy bỏ
          </button>
          <button
            type="submit"
            form="service-form"
            disabled={isLoading || !formik.isValid}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-label-md bg-primary text-on-primary hover:opacity-90 transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && <span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>}
            {initialData ? 'Xác nhận thay đổi' : 'Tạo mới'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceFormModal;
