/**
 * User service.
 * BUG: null reference — accessing nested properties without a null check.
 */

interface ApiResponse {
  data?: {
    user?: {
      name: string;
      email: string;
    };
  };
}

export function getUserName(response: ApiResponse): string {
  // BUG (Null Reference): response.data and response.data.user may be undefined.
  return response.data.user.name;
}

export function greetUser(response: ApiResponse): string {
  return 'Hello, ' + response.data.user.name + '!';
}
