export const PROJECT_NAME_MAX_LENGTH = 80;
export const PROJECT_DESCRIPTION_MAX_LENGTH = 300;

export const PROFILE_USERNAME_MAX_LENGTH = 50;
export const PROFILE_DISPLAY_NAME_MAX_LENGTH = 100;
export const PROFILE_BIO_MAX_LENGTH = 1000;
export const PROFILE_WEBSITE_MAX_LENGTH = 2048;

export interface ProfileUpdateData {
  username: string | null;
  display_name: string | null;
  bio: string | null;
  website: string | null;
}

export interface CreateProjectData {
  name: string;
  description: string | null;
}

export interface UpdateProjectData extends CreateProjectData {
  projectId: number;
}

type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export function isPositiveSafeInteger(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    Number.isSafeInteger(value) &&
    value > 0
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseNullableString(
  value: unknown,
  maxLength: number,
  label: string,
): ValidationResult<string | null> {
  if (value === null) {
    return { success: true, data: null };
  }

  if (typeof value !== "string") {
    return { success: false, error: `Invalid ${label}.` };
  }

  const trimmed = value.trim();

  if (trimmed.length === 0) {
    return { success: true, data: null };
  }

  if (trimmed.length > maxLength) {
    return {
      success: false,
      error: `${label[0].toUpperCase()}${label.slice(1)} must be ${maxLength} characters or fewer.`,
    };
  }

  return { success: true, data: trimmed };
}

export function parseProfileUpdateInput(
  input: unknown,
): ValidationResult<ProfileUpdateData> {
  if (!isRecord(input)) {
    return { success: false, error: "Invalid profile update." };
  }

  const username = parseNullableString(
    input.username,
    PROFILE_USERNAME_MAX_LENGTH,
    "username",
  );
  if (!username.success) return { success: false, error: username.error };

  const displayName = parseNullableString(
    input.display_name,
    PROFILE_DISPLAY_NAME_MAX_LENGTH,
    "display name",
  );
  if (!displayName.success) {
    return { success: false, error: displayName.error };
  }

  const bio = parseNullableString(input.bio, PROFILE_BIO_MAX_LENGTH, "bio");
  if (!bio.success) return { success: false, error: bio.error };

  const website = parseNullableString(
    input.website,
    PROFILE_WEBSITE_MAX_LENGTH,
    "website",
  );
  if (!website.success) return { success: false, error: website.error };

  if (website.data !== null) {
    let url: URL;

    try {
      url = new URL(website.data);
    } catch {
      return { success: false, error: "Please enter a valid website URL." };
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return {
        success: false,
        error: "Website must use http:// or https://.",
      };
    }
  }

  return {
    success: true,
    data: {
      username: username.data,
      display_name: displayName.data,
      bio: bio.data,
      website: website.data,
    },
  };
}

function parseProjectFields(
  input: Record<string, unknown>,
): ValidationResult<CreateProjectData> {
  if (typeof input.name !== "string") {
    return { success: false, error: "Project name is required." };
  }

  const name = input.name.trim();

  if (name.length === 0) {
    return { success: false, error: "Project name is required." };
  }

  if (name.length > PROJECT_NAME_MAX_LENGTH) {
    return {
      success: false,
      error: `Project name must be ${PROJECT_NAME_MAX_LENGTH} characters or fewer.`,
    };
  }

  let description: string | null = null;

  if (input.description !== undefined && input.description !== null) {
    if (typeof input.description !== "string") {
      return { success: false, error: "Invalid project description." };
    }

    const trimmedDescription = input.description.trim();

    if (trimmedDescription.length > PROJECT_DESCRIPTION_MAX_LENGTH) {
      return {
        success: false,
        error: `Project description must be ${PROJECT_DESCRIPTION_MAX_LENGTH} characters or fewer.`,
      };
    }

    description = trimmedDescription.length > 0 ? trimmedDescription : null;
  }

  return {
    success: true,
    data: {
      name,
      description,
    },
  };
}

export function parseCreateProjectInput(
  input: unknown,
): ValidationResult<CreateProjectData> {
  if (!isRecord(input)) {
    return { success: false, error: "Invalid project." };
  }

  return parseProjectFields(input);
}

export function parseUpdateProjectInput(
  input: unknown,
): ValidationResult<UpdateProjectData> {
  if (!isRecord(input)) {
    return { success: false, error: "Invalid project." };
  }

  if (!isPositiveSafeInteger(input.projectId)) {
    return { success: false, error: "Invalid project ID." };
  }

  const fields = parseProjectFields(input);

  if (!fields.success) return { success: false, error: fields.error };

  return {
    success: true,
    data: {
      projectId: input.projectId,
      ...fields.data,
    },
  };
}
