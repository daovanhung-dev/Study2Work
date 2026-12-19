import { toSafeMentorId } from '../../shared/models/mentor-api.models';

export interface ME11DiscussionAuthor {
  id: number;
  full_name: string;
  avatar_url: string | null;
}

export interface ME11DiscussionComment {
  id: number;
  discussion_id: number;
  content: string;
  author: ME11DiscussionAuthor;
  created_at: string;
}

export interface ME11Discussion {
  id: number;
  course_id: number;
  title: string;
  content: string;
  author: ME11DiscussionAuthor;
  status: string;
  comments: ME11DiscussionComment[];
}

export interface ME11DiscussionPage {
  items: ME11Discussion[];
  pagination: {
    page: number;
    size: number;
    total: number;
    total_pages: number;
  };
}

export function isME11DiscussionPage(value: unknown, page: number, size: number): value is ME11DiscussionPage {
  if (!isRecord(value) || !Array.isArray(value['items']) || !isRecord(value['pagination'])) return false;
  const pagination = value['pagination'];
  const total = pagination['total'];
  const totalPages = pagination['total_pages'];
  if (
    pagination['page'] !== page ||
    pagination['size'] !== size ||
    !Number.isSafeInteger(total) ||
    Number(total) < 0 ||
    !Number.isSafeInteger(totalPages) ||
    Number(totalPages) !== (Number(total) === 0 ? 0 : Math.ceil(Number(total) / size)) ||
    value['items'].length > size ||
    value['items'].length > Number(total)
  ) {
    return false;
  }
  const seen = new Set<string>();
  for (const item of value['items']) {
    if (!isME11Discussion(item)) return false;
    const id = toSafeMentorId(item.id);
    if (id === null || seen.has(id)) return false;
    seen.add(id);
  }
  return true;
}

export function isME11Discussion(value: unknown): value is ME11Discussion {
  return (
    isRecord(value) &&
    toSafeMentorId(value['id']) !== null &&
    toSafeMentorId(value['course_id']) !== null &&
    typeof value['title'] === 'string' &&
    typeof value['content'] === 'string' &&
    typeof value['status'] === 'string' &&
    isDiscussionAuthor(value['author']) &&
    Array.isArray(value['comments']) &&
    value['comments'].every(isDiscussionComment)
  );
}

function isDiscussionComment(value: unknown): value is ME11DiscussionComment {
  return (
    isRecord(value) &&
    toSafeMentorId(value['id']) !== null &&
    toSafeMentorId(value['discussion_id']) !== null &&
    typeof value['content'] === 'string' &&
    isDiscussionAuthor(value['author']) &&
    isDateTime(value['created_at'])
  );
}

function isDiscussionAuthor(value: unknown): value is ME11DiscussionAuthor {
  return (
    isRecord(value) &&
    toSafeMentorId(value['id']) !== null &&
    typeof value['full_name'] === 'string' &&
    (value['avatar_url'] === null || value['avatar_url'] === undefined || typeof value['avatar_url'] === 'string')
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isDateTime(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value));
}
