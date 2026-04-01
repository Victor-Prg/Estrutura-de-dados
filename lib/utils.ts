import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatBrazilianNumber(value: string): string {
  // Remove tudo que não for dígito
  const cleanValue = value.replace(/\D/g, "");
  
  if (!cleanValue) return "";
  
  // Converte para número (tratando como centavos)
  const numberValue = parseInt(cleanValue, 10) / 100;
  
  // Formata no padrão pt-BR
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numberValue);
}
