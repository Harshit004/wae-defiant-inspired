import { NextResponse } from 'next/server';
import { readLatestDB, mutateDB, HttpError } from '@/lib/db';
import { ProductDetails, Product } from '@/data/products';

export async function GET() {
  try {
    const { state: { products, categories } } = await readLatestDB();
    return NextResponse.json({
      success: true,
      products: Object.values(products),
      categories: Object.values(categories),
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to read products.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, id, productData, categoryId, subCategory } = body;

    if (action === 'create') {
      const product = await mutateDB((dbState) => {
        const { id: inputId, name, categoryName, heroSubtitle, images, imageAlts, featuresList, specifications, status, description, heroImage, heroTagline, heroSubtext, heroCtaText, heroCtaLink, showcaseCtaText, showcaseCtaLink, brochurePdf, datasheetPdf, variants, displayImageIndex, hoverImageIndex, displayOrder } = productData;

        const generatedId = inputId
          ? inputId.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
          : name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

        if (dbState.products[generatedId]) {
          throw new HttpError(`Product with ID/slug "${generatedId}" already exists.`, 400);
        }

        const parentCategory = dbState.categories[categoryId];
        if (!parentCategory) {
          throw new HttpError(`Parent category "${categoryId}" not found.`, 400);
        }

        // Add to PRODUCTS
        const newProductDetails: ProductDetails = {
          id: generatedId,
          name,
          categoryName: categoryName || parentCategory.title,
          heroSubtitle: heroSubtitle || '',
          images: images || [],
          imageAlts: Array.isArray(imageAlts) ? imageAlts : [],
          featuresList: featuresList || [],
          specifications: specifications || {
            storageCapacity: [],
            waterTemp: { cold: '', hot: '' },
            greenCertification: '',
            dripTray: '',
            refrigerant: '',
            dimensions: [],
            powerRequirement: '',
            purificationSystem: '',
            pointOfUseSterilization: ''
          },
          status: status || 'Live',
          description: description || '',
          heroImage: heroImage || '',
          heroTagline: heroTagline || '',
          heroSubtext: heroSubtext || '',
          heroCtaText: heroCtaText || '',
          heroCtaLink: heroCtaLink || '',
          showcaseCtaText: showcaseCtaText || '',
          showcaseCtaLink: showcaseCtaLink || '',
          brochurePdf: brochurePdf || '',
          variants: variants || { hot: true, cold: true, ambient: true },
          displayImageIndex: displayImageIndex !== undefined ? displayImageIndex : 0,
          hoverImageIndex: hoverImageIndex !== undefined ? hoverImageIndex : null,
          displayOrder: displayOrder !== undefined ? displayOrder : parentCategory.products.length
        };

        dbState.products[generatedId] = newProductDetails;

        // Add to parent category's product list
        const chosenIndex = displayImageIndex !== undefined ? displayImageIndex : 0;
        const displayImageUrl = images && images[chosenIndex] ? images[chosenIndex] : (images && images[0] ? images[0] : '');

        const categoryProduct: Product = {
          id: generatedId,
          name,
          category: subCategory || 'free-standing',
          image: displayImageUrl,
          hoverImage: hoverImageIndex !== null && hoverImageIndex !== undefined && images && images[hoverImageIndex] ? images[hoverImageIndex] : null,
          displayOrder: newProductDetails.displayOrder
        };
        parentCategory.products.push(categoryProduct);

        return newProductDetails;
      });

      return NextResponse.json({ success: true, product });
    }

    if (action === 'update') {
      const product = await mutateDB((dbState) => {
        if (!id || !dbState.products[id]) {
          throw new HttpError('Product not found.', 404);
        }

        const { inputId, name, categoryName, heroSubtitle, images, imageAlts, featuresList, specifications, status, description, heroImage, heroTagline, heroSubtext, heroCtaText, heroCtaLink, showcaseCtaText, showcaseCtaLink, brochurePdf, datasheetPdf, variants, displayImageIndex, hoverImageIndex, displayOrder } = productData;

        const generatedId = inputId
          ? inputId.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
          : id;

        if (generatedId !== id && dbState.products[generatedId]) {
          throw new HttpError(`Product with slug "${generatedId}" already exists.`, 400);
        }

        const existing = dbState.products[id];

        const parentCategory = dbState.categories[categoryId];
        if (!parentCategory) {
          throw new HttpError(`Parent category "${categoryId}" not found.`, 400);
        }

        // Update PRODUCTS
        dbState.products[generatedId] = {
          ...existing,
          id: generatedId,
          name: name || existing.name,
          categoryName: categoryName !== undefined ? categoryName : (existing.categoryName || parentCategory.title),
          heroSubtitle: heroSubtitle !== undefined ? heroSubtitle : existing.heroSubtitle,
          images: images || existing.images,
          imageAlts: imageAlts !== undefined ? imageAlts : existing.imageAlts,
          featuresList: featuresList || existing.featuresList,
          specifications: specifications || existing.specifications,
          status: status || existing.status || 'Live',
          description: description !== undefined ? description : existing.description,
          heroImage: heroImage !== undefined ? heroImage : existing.heroImage,
          heroTagline: heroTagline !== undefined ? heroTagline : existing.heroTagline,
          heroSubtext: heroSubtext !== undefined ? heroSubtext : existing.heroSubtext,
          heroCtaText: heroCtaText !== undefined ? heroCtaText : existing.heroCtaText,
          heroCtaLink: heroCtaLink !== undefined ? heroCtaLink : existing.heroCtaLink,
          showcaseCtaText: showcaseCtaText !== undefined ? showcaseCtaText : existing.showcaseCtaText,
          showcaseCtaLink: showcaseCtaLink !== undefined ? showcaseCtaLink : existing.showcaseCtaLink,
          brochurePdf: brochurePdf !== undefined ? brochurePdf : existing.brochurePdf,
          variants: variants || existing.variants || { hot: true, cold: true, ambient: true },
          displayImageIndex: displayImageIndex !== undefined ? displayImageIndex : (existing.displayImageIndex !== undefined ? existing.displayImageIndex : 0),
          hoverImageIndex: hoverImageIndex !== undefined ? hoverImageIndex : (existing.hoverImageIndex !== undefined ? existing.hoverImageIndex : null),
          displayOrder: displayOrder !== undefined ? displayOrder : (existing.displayOrder !== undefined ? existing.displayOrder : parentCategory.products.length)
        };

        if (generatedId !== id) {
          delete dbState.products[id];
        }

        // Update/Move category placement
        Object.keys(dbState.categories).forEach((catKey) => {
          dbState.categories[catKey].products = dbState.categories[catKey].products.filter(
            (p) => p.id !== id
          );
        });

        const chosenIndex = displayImageIndex !== undefined ? displayImageIndex : (existing.displayImageIndex !== undefined ? existing.displayImageIndex : 0);
        const activeImages = images || existing.images || [];
        const newDisplayImageUrl = activeImages[chosenIndex] ? activeImages[chosenIndex] : (activeImages[0] || '');
        const newHoverIndex = dbState.products[generatedId].hoverImageIndex;
        const newHoverImageUrl = newHoverIndex !== null && newHoverIndex !== undefined && activeImages && activeImages[newHoverIndex] ? activeImages[newHoverIndex] : null;

        const categoryProduct: Product = {
          id: generatedId,
          name: name || existing.name,
          category: subCategory || 'free-standing',
          image: newDisplayImageUrl,
          hoverImage: newHoverImageUrl,
          displayOrder: dbState.products[generatedId].displayOrder
        };

        const existingIdx = parentCategory.products.findIndex(p => p.id === generatedId);
        if (existingIdx >= 0) {
          parentCategory.products[existingIdx] = categoryProduct;
        } else {
          parentCategory.products.push(categoryProduct);
        }

        return dbState.products[generatedId];
      });

      return NextResponse.json({ success: true, product });
    }

    if (action === 'delete') {
      await mutateDB((dbState) => {
        if (!id || !dbState.products[id]) {
          throw new HttpError('Product not found.', 404);
        }

        // Remove from PRODUCTS
        delete dbState.products[id];

        // Remove from CATEGORIES product lists
        Object.keys(dbState.categories).forEach((catKey) => {
          dbState.categories[catKey].products = dbState.categories[catKey].products.filter(
            (p) => p.id !== id
          );
        });
      });

      return NextResponse.json({ success: true, message: 'Product deleted successfully.' });
    }

    if (action === 'reorder') {
      const { reorderedProducts } = body;
      if (!Array.isArray(reorderedProducts)) {
        return NextResponse.json({ success: false, message: 'Invalid reorder data.' }, { status: 400 });
      }

      await mutateDB((dbState) => {
        reorderedProducts.forEach((rp) => {
          if (dbState.products[rp.id]) {
            dbState.products[rp.id].displayOrder = rp.displayOrder;
          }

          Object.keys(dbState.categories).forEach((catKey) => {
            const pIdx = dbState.categories[catKey].products.findIndex((p) => p.id === rp.id);
            if (pIdx >= 0) {
              dbState.categories[catKey].products[pIdx].displayOrder = rp.displayOrder;
            }
          });
        });

        Object.keys(dbState.categories).forEach((catKey) => {
          dbState.categories[catKey].products.sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
        });
      });

      return NextResponse.json({ success: true, message: 'Products reordered successfully.' });
    }

    return NextResponse.json({ success: false, message: 'Invalid action.' }, { status: 400 });
  } catch (error: any) {
    console.error('Error in Product API:', error);
    const status = error instanceof HttpError ? error.status : 500;
    return NextResponse.json({ success: false, message: error.message || 'Internal server error.' }, { status });
  }
}
