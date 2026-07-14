/* ============================================
   TradeVerse — React Query API Hooks
   ============================================ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// ---- Generic Fetcher ----
async function api<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// ---- Products ----
interface ProductsResponse {
  products: any[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function useProducts(params: { search?: string; category?: string; sort?: string; page?: number; limit?: number } = {}) {
  const sp = new URLSearchParams();
  if (params.search) sp.set("search", params.search);
  if (params.category) sp.set("category", params.category);
  if (params.sort) sp.set("sort", params.sort);
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  const qs = sp.toString();

  return useQuery<ProductsResponse>({
    queryKey: ["products", params],
    queryFn: () => api(`/api/products${qs ? `?${qs}` : ""}`),
  });
}

export function useProduct(slug: string) {
  return useQuery<{ product: any }>({
    queryKey: ["product", slug],
    queryFn: () => api(`/api/products/${slug}`),
    enabled: !!slug,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => api("/api/products", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: any }) =>
      api(`/api/products/${slug}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => api(`/api/products/${slug}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

// ---- Suppliers ----
interface SuppliersResponse {
  suppliers: any[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function useSuppliers(params: { search?: string; country?: string; verified?: boolean; page?: number } = {}) {
  const sp = new URLSearchParams();
  if (params.search) sp.set("search", params.search);
  if (params.country) sp.set("country", params.country);
  if (params.verified) sp.set("verified", "true");
  if (params.page) sp.set("page", String(params.page));
  const qs = sp.toString();

  return useQuery<SuppliersResponse>({
    queryKey: ["suppliers", params],
    queryFn: () => api(`/api/suppliers${qs ? `?${qs}` : ""}`),
  });
}

export function useSupplier(slug: string) {
  return useQuery<{ supplier: any; products: any[] }>({
    queryKey: ["supplier", slug],
    queryFn: () => api(`/api/suppliers/${slug}`),
    enabled: !!slug,
  });
}

// ---- RFQs ----
interface RFQsResponse {
  rfqs: any[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function useRFQs(params: { status?: string; page?: number } = {}) {
  const sp = new URLSearchParams();
  if (params.status) sp.set("status", params.status);
  if (params.page) sp.set("page", String(params.page));
  const qs = sp.toString();

  return useQuery<RFQsResponse>({
    queryKey: ["rfqs", params],
    queryFn: () => api(`/api/rfqs${qs ? `?${qs}` : ""}`),
  });
}

export function useCreateRFQ() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => api("/api/rfqs", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["rfqs"] }),
  });
}

export function useSubmitQuote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ rfqId, data }: { rfqId: string; data: any }) =>
      api(`/api/rfqs/${rfqId}/quote`, { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["rfqs"] }),
  });
}

// ---- Orders ----
export function useOrders() {
  return useQuery<{ orders: any[] }>({
    queryKey: ["orders"],
    queryFn: () => api("/api/orders"),
  });
}

export function useCreateOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => api("/api/orders", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

// ---- Messages ----
export function useMessages() {
  return useQuery<{ conversations: any[] }>({
    queryKey: ["messages"],
    queryFn: () => api("/api/messages"),
  });
}

export function useSendMessage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { receiverId: string; content: string }) =>
      api("/api/messages", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["messages"] }),
  });
}

// ---- Admin ----
export function useAdminStats() {
  return useQuery<{ stats: any; recentUsers: any[]; recentOrders: any[] }>({
    queryKey: ["admin-stats"],
    queryFn: () => api("/api/admin/stats"),
  });
}
