import React, { useState } from "react";
import { X, Plus, Battery as BatteryIcon } from "lucide-react";

interface AddBatteryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (battery: {
    brand: string;
    amperage: number;
    price: number;
    quantity: number;
    minStock: number;
    alertEnabled: boolean;
  }) => void;
}

export const AddBatteryModal: React.FC<AddBatteryModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [brand, setBrand] = useState("");
  const [amperage, setAmperage] = useState<number | "">("");
  const [price, setPrice] = useState<number | "">("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [minStock, setMinStock] = useState<number | "">("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      brand,
      amperage: Number(amperage),
      price: Number(price),
      quantity: Number(quantity),
      minStock: Number(minStock) || 2, // Padrão de 2 se não preenchido
      alertEnabled: true,
    });
    onClose();
    // Limpar formulário
    setBrand("");
    setAmperage("");
    setPrice("");
    setQuantity("");
    setMinStock("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden border border-gray-200 animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-blue-600">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BatteryIcon size={20} /> Nova Bateria
          </h2>
          <button
            onClick={onClose}
            className="text-blue-100 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-white">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
              Marca
            </label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 text-lg font-bold text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              placeholder="Ex: Moura"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                Amperagem
              </label>
              <div className="relative">
                <input
                  type="number"
                  required
                  min="0"
                  value={amperage}
                  onChange={(e) =>
                    setAmperage(
                      e.target.value === "" ? "" : Number(e.target.value),
                    )
                  }
                  className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 text-lg font-bold text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                  Ah
                </span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                Quantidade
              </label>
              <input
                type="number"
                required
                min="1"
                value={quantity}
                onChange={(e) =>
                  setQuantity(
                    e.target.value === "" ? "" : Number(e.target.value),
                  )
                }
                className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 text-lg font-bold text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
              Estoque Mínimo (Alerta)
            </label>
            <input
              type="number"
              min="0"
              value={minStock}
              onChange={(e) =>
                setMinStock(e.target.value === "" ? "" : Number(e.target.value))
              }
              className="w-full px-3 py-3 rounded-xl border-2 border-gray-200 text-lg font-bold text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              placeholder="Padrão: 2"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
              Preço de Venda
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">
                R$
              </span>
              <input
                type="number"
                required
                step="0.01"
                min="0"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value === "" ? "" : Number(e.target.value))
                }
                className="w-full pl-10 pr-3 py-3 rounded-xl border-2 border-gray-200 text-lg font-bold text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] uppercase tracking-wide flex items-center justify-center gap-2"
            >
              <Plus size={20} /> Adicionar Estoque
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
