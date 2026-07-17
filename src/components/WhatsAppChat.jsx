import React from "react";

const WhatsAppChat = ({
  phoneNumber = "919876543210", // without + or spaces
  message = "Hello! I would like more information."
}) => {
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
  <a
  href={url}
  target="_blank"
  rel="noopener noreferrer"
  className="group fixed bottom-5 right-5 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg flex items-center transition-all duration-300"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    className="w-6 h-6 fill-white"
  >
    <path d="M16 .4C7.2.4 0 7.6 0 16.4c0 2.9.8 5.7 2.3 8.2L0 32l7.6-2.3c2.4 1.3 5.1 2 7.9 2 8.8 0 16-7.2 16-16S24.8.4 16 .4zm0 29.3c-2.5 0-4.9-.7-7-2l-.5-.3-4.5 1.4 1.5-4.4-.3-.5c-1.4-2.2-2.2-4.8-2.2-7.5 0-7.6 6.2-13.8 13.8-13.8S29.6 8.8 29.6 16.4 23.4 29.7 16 29.7zm7.6-10.4c-.4-.2-2.3-1.1-2.7-1.2-.4-.1-.6-.2-.9.2s-1 1.2-1.2 1.4c-.2.2-.5.3-.9.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.8-2.2-2-2.6-.2-.4 0-.6.1-.8.1-.1.4-.5.6-.7.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6s-.9-2.2-1.2-3c-.3-.8-.6-.7-.9-.7h-.8c-.3 0-.6.1-.9.4s-1.2 1.2-1.2 3c0 1.8 1.3 3.5 1.5 3.7.2.2 2.6 4 6.4 5.6.9.4 1.6.6 2.1.8.9.3 1.7.3 2.3.2.7-.1 2.3-.9 2.6-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.3-.7-.5z" />
  </svg>

  <span className=" max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-3 transition-all duration-300">
    Chat With Us
  </span>
</a>
  );
};

export default WhatsAppChat;