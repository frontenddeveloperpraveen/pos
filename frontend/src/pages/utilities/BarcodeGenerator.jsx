import { useState } from "react";
import Layout from "../../components/Layout";
import PageHeader from "../../components/PageHeader";

const DEFAULT_BARCODE =
  "https://bwipjs-api.metafloor.com/?bcid=code128&text=1234567890&scale=3&height=10&includetext=true";

const DEFAULT_QR =
  "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=1234567890";

const LOADING_GIF = "https://i.gifer.com/ZZ5H.gif"; // lightweight loading gif

const BarcodeGenerator = () => {
  const [formData, setFormData] = useState({
    itemName: "",
    sku: "",
    price: "",
    barcodeType: "CODE128",
    quantity: 1,
    paperSize: "A4",
    includePrice: true,
    includeName: true,
  });

  const [barcodeImage, setBarcodeImage] = useState(DEFAULT_BARCODE);
  const [loading, setLoading] = useState(false);

  const barcodeTypes = ["CODE128", "CODE39", "EAN13", "UPC", "QR Code"];
  const paperSizes = [
    "A4",
    "Letter",
    "Label 40x20mm",
    "Label 50x25mm",
    "Label 60x30mm",
  ];

  const downloadImage = async () => {
    try {
      const imageUrl =
        formData.barcodeType === "QR Code" ? barcodeImage : barcodeImage;

      const response = await fetch(imageUrl);
      const blob = await response.blob();

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${formData.sku || "barcode"}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  const generateBarcode = async () => {
    if (!formData.sku) return;

    try {
      setLoading(true);

      let url = "";

      if (formData.barcodeType === "QR Code") {
        url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
          formData.sku
        )}`;
      } else {
        const bcid =
          formData.barcodeType === "CODE128"
            ? "code128"
            : formData.barcodeType === "CODE39"
            ? "code39"
            : formData.barcodeType === "EAN13"
            ? "ean13"
            : "upca";

        url = `https://bwipjs-api.metafloor.com/?bcid=${bcid}&text=${encodeURIComponent(
          formData.sku
        )}&scale=3&height=10&includetext=true`;
      }

      const res = await fetch(url);
      const blob = await res.blob();
      setBarcodeImage(URL.createObjectURL(blob));
    } catch (err) {
      console.error("Barcode generation failed", err);
    } finally {
      setLoading(false);
    }
  };

  // Update default image when barcode type changes
  const previewImage =
    formData.barcodeType === "QR Code" ? DEFAULT_QR : barcodeImage;

  return (
    <Layout>
      <PageHeader
        title="Barcode Generator"
        description="Generate and print barcodes for your products"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-main mb-4">
              Barcode Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Item Name
                </label>
                <input
                  type="text"
                  value={formData.itemName}
                  onChange={(e) =>
                    setFormData({ ...formData, itemName: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  SKU / Barcode Number
                </label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) =>
                    setFormData({ ...formData, sku: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Price
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Barcode Type
                </label>
                <select
                  value={formData.barcodeType}
                  onChange={(e) =>
                    setFormData({ ...formData, barcodeType: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  {barcodeTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Quantity
                </label>
                <input
                  type="number"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      quantity: parseInt(e.target.value) || 1,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-2">
                  Paper Size
                </label>
                <select
                  value={formData.paperSize}
                  onChange={(e) =>
                    setFormData({ ...formData, paperSize: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  {paperSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-main mb-4">Print Options</h2>

            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.includeName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      includeName: e.target.checked,
                    })
                  }
                  className="w-5 h-5 text-indigo-600 rounded"
                />
                <span className="text-secondary">Include Item Name</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.includePrice}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      includePrice: e.target.checked,
                    })
                  }
                  className="w-5 h-5 text-indigo-600 rounded"
                />
                <span className="text-secondary">Include Price</span>
              </label>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl shadow-sm p-6 sticky top-4">
            <h2 className="text-lg font-bold text-main mb-4">Preview</h2>

            <div className="border-2 border-dashed border-default rounded-lg p-8 text-center">
              <div className="inline-block bg-card p-4 border-2 border-default rounded-lg">
                {loading ? (
                  <img
                    src={LOADING_GIF}
                    alt="Loading"
                    className="mx-auto w-16"
                  />
                ) : (
                  <img
                    src={previewImage}
                    alt="Barcode Preview"
                    className="mx-auto"
                  />
                )}

                {formData.includeName && formData.itemName && (
                  <p className="text-sm font-medium text-main mt-2">
                    {formData.itemName}
                  </p>
                )}

                {formData.includePrice && formData.price && (
                  <p className="text-lg font-bold text-main">
                    ₹{formData.price}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={generateBarcode}
                disabled={loading}
                className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium disabled:opacity-60"
              >
                {loading ? "Generating..." : "Generate Barcode"}
              </button>

              <button
                onClick={downloadImage}
                className="w-full py-3 border border-default text-secondary rounded-lg hover:bg-surface cursor-pointer"
              >
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BarcodeGenerator;
