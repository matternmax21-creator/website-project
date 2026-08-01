const API_BASE = "https://api.printify.com/v1";

function authHeaders() {
  const apiKey = process.env.PRINTIFY_API_KEY;
  if (!apiKey) throw new Error("PRINTIFY_API_KEY is not set in .env");
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...authHeaders(), ...(options.headers || {}) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Printify API ${res.status} ${res.statusText} on ${path}: ${body}`);
  }
  return res.json();
}

// Discovery helpers (used by generate.js shops|blueprints|variants commands)
// so the shop/blueprint/print-provider/variant IDs can be looked up rather
// than guessed.
export async function listShops() {
  return request("/shops.json");
}

export async function listBlueprints() {
  return request("/catalog/blueprints.json");
}

export async function listPrintProviders(blueprintId) {
  return request(`/catalog/blueprints/${blueprintId}/print_providers.json`);
}

export async function listVariants(blueprintId, printProviderId) {
  return request(`/catalog/blueprints/${blueprintId}/print_providers/${printProviderId}/variants.json`);
}

// Uploads a PNG (as base64) to the Printify media library. Returns the image id.
export async function uploadImage(fileName, base64Contents) {
  const result = await request("/uploads/images.json", {
    method: "POST",
    body: JSON.stringify({ file_name: fileName, contents: base64Contents }),
  });
  return result.id;
}

// Creates a product in DRAFT state (nothing here calls the /publish.json
// endpoint, so it never goes live / never pushes to a sales channel).
export async function createDraftProduct({
  shopId,
  blueprintId,
  printProviderId,
  variantIds,
  priceCents,
  imageId,
  title,
  description,
  tags,
}) {
  const body = {
    title,
    description,
    blueprint_id: Number(blueprintId),
    print_provider_id: Number(printProviderId),
    variants: variantIds.map((id) => ({ id: Number(id), price: Number(priceCents), is_enabled: true })),
    print_areas: [
      {
        variant_ids: variantIds.map(Number),
        placeholders: [
          {
            position: "front",
            images: [{ id: imageId, x: 0.5, y: 0.5, scale: 1, angle: 0 }],
          },
        ],
      },
    ],
    tags,
  };

  return request(`/shops/${shopId}/products.json`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}
