/**
 * Placeholder editorial photography sourced from Unsplash.
 * Swap for real Fancy James Boutique product/lifestyle photography
 * (served via Cloudinary/S3) before launch.
 */
function unsplash(id: string, w = 1200, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const heroImages = [
  unsplash("photo-1490481651871-ab68de25d43d", 1920),
  unsplash("photo-1483985988355-763728e1935b", 1920),
  unsplash("photo-1490578474895-699cd4e2cf59", 1920),
  unsplash("photo-1524504388940-b1c1722653e1", 1920),
];

export const categoryImages = {
  dresses: unsplash("photo-1595777457583-95e059d581b8"),
  eveningWear: unsplash("photo-1566174053879-31528523f8ae"),
  casualChic: unsplash("photo-1487222477894-8943e31ef7b2"),
  accessories: unsplash("photo-1591047139829-d91aecb6caea"),
  shoes: unsplash("photo-1543163521-1bf539c55dd2"),
  handbags: unsplash("photo-1584917865442-de89df76afd3"),
  jewelry: unsplash("photo-1515562141207-7a88fb7ce338"),
  outerwear: unsplash("photo-1551028719-00167b16eac5"),
};

export const productImagePool = [
  unsplash("photo-1595777457583-95e059d581b8"),
  unsplash("photo-1566174053879-31528523f8ae"),
  unsplash("photo-1487222477894-8943e31ef7b2"),
  unsplash("photo-1469334031218-e382a71b716b"),
  unsplash("photo-1554568218-0f1715e72254"),
  unsplash("photo-1434389677669-e08b4cac3105"),
  unsplash("photo-1479064555552-3ef4979f8908"),
  unsplash("photo-1445205170230-053b83016050"),
  unsplash("photo-1509631179647-0177331693ae"),
  unsplash("photo-1509319117193-57bab727e09d"),
  unsplash("photo-1441984904996-e0b6ba687e04"),
  unsplash("photo-1544022613-e87ca75a784a"),
  unsplash("photo-1515372039744-b8f02a3ae446"),
  unsplash("photo-1544957992-20514f595d6f"),
  unsplash("photo-1496217590455-aa63a8350eea"),
  unsplash("photo-1550639525-c97d455acf70"),
  unsplash("photo-1552374196-c4e7ffc6e126"),
  unsplash("photo-1503342217505-b0a15ec3261c"),
  unsplash("photo-1529139574466-a303027c1d8b"),
  unsplash("photo-1520367445093-50dc08a59d9d"),
];

export const lookbookImages = [
  unsplash("photo-1483985988355-763728e1935b", 1400),
  unsplash("photo-1490578474895-699cd4e2cf59", 1400),
  unsplash("photo-1490481651871-ab68de25d43d", 1400),
  unsplash("photo-1524504388940-b1c1722653e1", 1400),
  unsplash("photo-1509631179647-0177331693ae", 1400),
  unsplash("photo-1469334031218-e382a71b716b", 1400),
  unsplash("photo-1515372039744-b8f02a3ae446", 1400),
  unsplash("photo-1554568218-0f1715e72254", 1400),
  unsplash("photo-1544957992-20514f595d6f", 1400),
];

export const instagramImages = [
  unsplash("photo-1487222477894-8943e31ef7b2", 600),
  unsplash("photo-1469334031218-e382a71b716b", 600),
  unsplash("photo-1554568218-0f1715e72254", 600),
  unsplash("photo-1509631179647-0177331693ae", 600),
  unsplash("photo-1441984904996-e0b6ba687e04", 600),
  unsplash("photo-1544022613-e87ca75a784a", 600),
];

export const aboutImages = {
  storefront: unsplash("photo-1552374196-c4e7ffc6e126", 1600),
  owner: unsplash("photo-1509319117193-57bab727e09d", 1000),
  interior: unsplash("photo-1441986300917-64674bd600d8", 1600),
  detail: unsplash("photo-1445205170230-053b83016050", 1000),
};

export function pickImage(seedIndex: number) {
  return productImagePool[seedIndex % productImagePool.length];
}
