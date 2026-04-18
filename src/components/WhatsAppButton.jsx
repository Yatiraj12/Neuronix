export default function WhatsAppButton() {
  const phoneNumber = "919999999999";
  const message = "Hi, I'm interested in your services";

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg 
      hover:scale-110 transition-all duration-300 animate-pulse"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
        alt="WhatsApp"
        className="w-6 h-6"
      />
    </a>
  );
}