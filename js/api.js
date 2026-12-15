const API_BASE = "/api";

export class ApiError extends Error {
  constructor(status, message, body) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

async function request(method, path, data) {
  const init = { method, headers: {} };
  if (data !== undefined) {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(data);
  }
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, init);
  } catch (err) {
    throw new ApiError(0, "Không kết nối được máy chủ mock", err);
  }
  const text = await res.text();
  const body = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new ApiError(res.status, `Yêu cầu thất bại (${res.status})`, body);
  }
  return body;
}

export const api = {
  request,
  list: (resource, query = "") => request("GET", `/${resource}${query}`),
  get: (resource, id) => request("GET", `/${resource}/${id}`),
  create: (resource, data) => request("POST", `/${resource}`, data),
  update: (resource, id, data) => request("PUT", `/${resource}/${id}`, data),
  patch: (resource, id, data) => request("PATCH", `/${resource}/${id}`, data),
  remove: (resource, id) => request("DELETE", `/${resource}/${id}`),
};
