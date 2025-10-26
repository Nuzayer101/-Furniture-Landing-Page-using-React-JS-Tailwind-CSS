import React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-[#F7F7F7] grid grid-cols-1 md:grid-cols-4 gap-8 px-8 py-10">
      
      <div className="max-w-xs">
        <h1 className="text-2xl font-bold mb-4">Panto</h1>
        <p className="text-sm text-gray-600">
          The advantage of hiring a workspace with us is that it gives you
          comfortable service and all-around facilities.
        </p>
      </div>

      <div>
        <h1 className="font-semibold mb-3">Services</h1>
        <ul className="space-y-2 text-sm">
          <li>Email Marketing</li>
          <li>Campaigns</li>
          <li>Branding</li>
        </ul>
      </div>

      <div>
        <h1 className="font-semibold mb-3">Furniture</h1>
        <ul className="space-y-2 text-sm">
          <li>Beds</li>
          <li>Chair</li>
          <li>Tables</li>
          <li>All</li>
        </ul>
      </div>

      <div>
        <h1 className="font-semibold mb-3">Follow Us</h1>
        <ul className="space-y-2 text-sm">
          <li>Instagram</li>
          <li>Twitter</li>
          <li>Facebook</li>
        </ul>
      </div>

    </div>
  );
};

export default Footer;
