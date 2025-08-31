import { v4 as uuidv4 } from "uuid";

import "./index.css";
import ManukaProductDetails from "../ManukaProductDetails";
import ManukaProductsImages from "../ManukaProductsImages";

const certificateImagesList = [
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615458/certifications_ysvkmu.png",
    altText: "certificates",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615457/certifications_1_ctgr8a.png",
    altText: "certificates",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615457/certifications_2_n3xvck.png",
    altText: "certificates",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615457/certifications_3_pquv2v.png",
    altText: "certificates",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615458/certifications_4_nor3og.png",
    altText: "certificates",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615458/certifications_5_ldv74b.png",
    altText: "certificates",
  },
];

const variantProductsImagesList = [
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615459/Label_Label_paints_zmuybt.png",
    altText: "image",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615459/manuka-honey-nz-umf24-125g-708601.png_k0xvm0.png",
    altText: "image",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615458/Label_Label_paints_1_uhbyg9.png",
    altText: "image",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615459/Label_Label_paints_3_owqu3i.png",
    altText: "image",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615459/Label_Label_paints_4_givrwy.png",
    altText: "image",
  },
  {
    id: uuidv4(),
    imageUrl:
      "https://res.cloudinary.com/dlrtegnvk/image/upload/v1756615459/Label_Label_paints_5_dlusjq.png",
    altText: "image",
  },
];

const Manuka = () => {
  return (
    <div className="manuka-container">
      <ManukaProductsImages />
      <ManukaProductDetails
        certificateImagesList={certificateImagesList}
        variantProductsImagesList={variantProductsImagesList}
      />
    </div>
  );
};

export default Manuka;
