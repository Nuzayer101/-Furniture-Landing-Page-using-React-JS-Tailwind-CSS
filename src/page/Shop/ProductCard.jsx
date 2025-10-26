import React from 'react';
import { getImgUrl } from '../../utils/getImgUrl';

const ProductCard = ({ item }) => (
<div>
    <div className=' bg-[#F7F7F7] '>
    <img  className=' ' src={getImgUrl(item.imageUrl)} alt={item.name || 'product image'} />
  </div>
  
</div>
);

export default ProductCard;
