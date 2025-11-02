import React, { useState } from "react";
import Modal from "../common/Modal";
import ProductForm from "./ProductForm";
import type { ProductFormData } from "../../schemas/productSchema";

interface CreateEditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialValues?: ProductFormData;
  onSave: (data: ProductFormData) => void;
}

const CreateEditProductModal: React.FC<CreateEditProductModalProps> = ({
  isOpen,
  onClose,
  initialValues,
  onSave,
}) => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    onSave(data);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialValues ? "Editar Producto" : "Crear Producto"}>
      <ProductForm initialValues={initialValues} onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </Modal>
  );
};

export default CreateEditProductModal;
