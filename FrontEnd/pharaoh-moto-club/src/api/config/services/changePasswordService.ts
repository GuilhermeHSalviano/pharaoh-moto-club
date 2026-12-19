import mainApiClient from "../mainAxiosInstance";

export async function changePassword(currentPassword: string, newPassword: string) {
  return await mainApiClient.post("/members/change-password", {
    currentPassword,
    newPassword,
  });
}
