/** Antwort der API bei Erfolg. */
export type ApiSuccess<T> = { data: T };

/** Antwort der API bei einem Fehler. */
export type ApiFailure = { error: { code: string; message: string } };

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
