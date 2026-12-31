
export const formatCurrency = (amount) => {
return new Intl.NumberFormat('en-NG', {
style: 'currency',
currency: 'NGN',
minimumFractionDigits: 0,
}).format(amount);
};


export const formatWhatsAppMessage = (cartItems, totalAmount, phoneNumber) => {
let message = `Hello LUXEVA! I would like to place an order:\n\n`;

cartItems.forEach(item => {
const lineTotal = item.price * item.quantity;
message += `- ${item.name}\n`;
message += ` Size: ${item.selectedSize} | Color: ${item.selectedColor}\n`;
message += ` Qty: ${item.quantity} @ ${formatCurrency(item.price)}\n`;
message += ` Line Total: ${formatCurrency(lineTotal)}\n\n`;
});

message += `Order Subtotal: ${formatCurrency(totalAmount)}\n\n`;
message += `Please confirm availability, delivery details, and payment instructions.`;


const encodedMessage = encodeURIComponent(message);

return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};



