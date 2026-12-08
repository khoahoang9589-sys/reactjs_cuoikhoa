import axios from 'axios';
import { DEFAULT_ADMIN_PAGE_SIZE } from '../constants/appConstants';
import http, { extractApiErrorMessage } from '../middlewares/http';

export const callApi = async (config, fallbackMessage) => {
  try {
    const response = await http.request(config);
    return { ok: true, content: response.data?.content };
  } catch (err) {
    if (axios.isCancel(err)) return { ok: false, cancelled: true };
    return { ok: false, message: extractApiErrorMessage(err, fallbackMessage) };
  }
};

export const uploadFile = (url, params, file, fallbackMessage) => {
  const data = new FormData();
  data.append('formFile', file);
  return callApi({ method: 'post', url, params, data }, fallbackMessage);
};

export const buildPageParams = ({
  pageIndex = 1,
  pageSize = DEFAULT_ADMIN_PAGE_SIZE,
  keyword = '',
}) => {
  const params = { pageIndex, pageSize };
  if (keyword.trim()) params.keyword = keyword.trim();
  return params;
};

export const normalizePage = (content, { pageIndex, pageSize }) => ({
  items: Array.isArray(content?.data) ? content.data : [],
  totalRow: content?.totalRow ?? 0,
  pageIndex: content?.pageIndex || pageIndex,
  pageSize: content?.pageSize || pageSize,
});

export const emptyPage = {
  items: [],
  totalRow: 0,
  pageIndex: 1,
  pageSize: DEFAULT_ADMIN_PAGE_SIZE,
};

export const saveEntity = async ({ id, baseUrl, values, imageUpload, messages }) => {
  const saved = await callApi(
    {
      method: id ? 'put' : 'post',
      url: id ? `${baseUrl}/${id}` : baseUrl,
      data: values,
    },
    messages.save,
  );

  if (!saved.ok || !imageUpload?.file) return saved;

  const entityId = id ?? saved.content?.id;
  if (!entityId) {
    return { ok: false, message: 'Đã lưu nhưng không xác định được mã để tải ảnh lên.' };
  }

  const uploaded = await uploadFile(
    imageUpload.url,
    { [imageUpload.param]: entityId },
    imageUpload.file,
    messages.upload,
  );

  return uploaded.ok ? saved : { ...uploaded, message: `Đã lưu nhưng ${uploaded.message}` };
};
