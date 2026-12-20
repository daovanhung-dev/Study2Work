import { timingSafeEqual } from "node:crypto";
import { Router } from "express";
import { z } from "zod";

import { asyncHandler } from "../../core/middleware.js";
import { ApiError, sendSuccess } from "../../core/responses.js";
import type { WorkDependencies } from "../../core/dependencies.js";
import { getStudentCvByEmail } from "./view.js";

const emailSchema = z.string().trim().email().max(255);

function hasValidServiceKey(expectedValue: string | undefined, providedValue: string | undefined): boolean {
  if (!expectedValue || !providedValue) return false;
  const expected = Buffer.from(expectedValue);
  const provided = Buffer.from(providedValue);
  return expected.length === provided.length && timingSafeEqual(expected, provided);
}

export function createSowiCvRouter(dependencies: WorkDependencies): Router {
  const router = Router();

  router.get("/students/me/cv", asyncHandler(async (request, response) => {
    if (!hasValidServiceKey(dependencies.config.sowiServiceSecret, request.get("x-sowi-service-key"))) {
      throw new ApiError({
        statusCode: 401,
        businessCode: "INVALID_SERVICE_CREDENTIALS",
        message: "Thông tin xác thực dịch vụ không hợp lệ.",
      });
    }

    const parsedEmail = emailSchema.safeParse(request.query.email);
    if (!parsedEmail.success) {
      throw new ApiError({
        statusCode: 400,
        businessCode: "INVALID_REQUEST",
        message: "Email Study không hợp lệ.",
      });
    }

    const result = await getStudentCvByEmail(dependencies.prisma, parsedEmail.data);
    return sendSuccess(
      request,
      response,
      result.statusCode,
      result.businessCode,
      result.message,
      result.data,
      result.meta,
    );
  }));

  return router;
}
