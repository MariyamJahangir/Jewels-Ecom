import { Product, CartItem } from '../types/Product';

export const WHATSAPP_NUMBER = '971527691568'; // Replace with actual WhatsApp number

export const generateWhatsAppMessage = (items: CartItem[] | { product: Product; quantity: number }[]) => {
  const isCartItems = 'price' in items[0];
  const orderItems = isCartItems 
    ? items as CartItem[]
    : (items as { product: Product; quantity: number }[]).map(item => ({ ...item.product, quantity: item.quantity }));

  let message = "🛍️ *New Jewelry Order*\n\n";
  
  let total = 0;
  
  orderItems.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    
    message += `${index + 1}. *${item.name}*\n`;
    message += `   💎 Material: ${item.material}\n`;
    message += `   💰 Price: ₹${item.price.toLocaleString()}\n`;
    message += `   📦 Quantity: ${item.quantity}\n`;
    message += `   💵 Subtotal: ₹${itemTotal.toLocaleString()}\n\n`;
  });
  
  message += `━━━━━━━━━━━━━━━━\n`;
  message += `💳 *Total Amount: ₹${total.toLocaleString()}*\n\n`;
  message += `📞 Please confirm this order and provide:\n`;
  message += `• Your full name\n`;
  message += `• Complete delivery address\n`;
  message += `• Preferred delivery date\n\n`;
  message += `Thank you for choosing Bella Jewels! ✨`;
  
  return encodeURIComponent(message);
};

// export const generateWhatsAppURL = (message: string) => {
//   return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
// };

export const generateWhatsAppURL = (message: string) => {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    // Mobile → open in WhatsApp app
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  } else {
    // Desktop → open directly in WhatsApp Web
    return `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${message}`;
  }
};

export const sendToWhatsApp = (items: CartItem[] | { product: Product; quantity: number }[]) => {
  const message = generateWhatsAppMessage(items);
  const url = generateWhatsAppURL(message);
  window.open(url, '_blank');
};