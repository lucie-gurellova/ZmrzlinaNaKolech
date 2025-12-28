/**
 * Function to get an application url
 */
export const getAppUrl = (): string => process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
