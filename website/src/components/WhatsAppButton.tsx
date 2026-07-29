// Floating WhatsApp button, shown on every page (added via root layout.tsx).
// To change the number or default message, edit the two constants below.

const whatsappNumber = "966591992865"; // digits only, no +, no spaces, country code first
const whatsappMessage =
  "Hi Terren, I'd like to know more about your services.";

export default function WhatsAppButton() {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Terren on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-2xl transition duration-300 hover:scale-110 hover:shadow-[0_0_25px_rgba(37,211,102,0.5)]"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-white"
        aria-hidden="true"
      >
        <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.226.616 4.377 1.786 6.253L3 29l7.94-2.746A12.9 12.9 0 0 0 16.004 27C22.632 27 28 21.627 28 15S22.632 3 16.004 3zm0 22.1a10.06 10.06 0 0 1-5.14-1.412l-.369-.219-4.712 1.63 1.554-4.59-.24-.375A10.05 10.05 0 0 1 5.9 15c0-5.577 4.53-10.1 10.104-10.1 5.573 0 10.1 4.523 10.1 10.1s-4.527 10.1-10.1 10.1zm5.53-7.57c-.302-.152-1.79-.883-2.068-.984-.278-.101-.48-.152-.682.152-.202.303-.782.984-.958 1.187-.176.202-.353.227-.655.076-.303-.152-1.278-.47-2.434-1.5-.9-.803-1.508-1.796-1.684-2.098-.176-.303-.019-.467.133-.618.137-.136.303-.354.454-.53.152-.177.202-.303.303-.505.101-.202.05-.379-.025-.53-.076-.152-.682-1.645-.934-2.253-.246-.591-.497-.51-.682-.52-.176-.008-.379-.01-.581-.01-.202 0-.53.076-.807.379-.278.303-1.06 1.036-1.06 2.526 0 1.49 1.085 2.929 1.236 3.132.151.202 2.135 3.26 5.174 4.573.723.312 1.287.498 1.727.638.725.23 1.386.198 1.908.12.582-.087 1.79-.732 2.042-1.44.253-.707.253-1.313.177-1.44-.076-.126-.278-.202-.581-.354z" />
      </svg>
    </a>
  );
}
