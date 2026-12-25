import { v2 as cloudinary } from 'cloudinary';



cloudinary.config({
  cloud_name: "jussyleite",
  api_key: "743278325623119",
  api_secret: "nYGtxlkrQJAKs2bFzSjlZrvfn4g",
});

// Altera de export default para export const
export { cloudinary };