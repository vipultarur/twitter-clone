"use server";

export async function shareAction(formData: FormData) {
  const desc = formData.get("desc");
  const file = formData.get("file") as File | null;

  console.log("Description:", desc);
  console.log("File:", file?.name);

  return { success: true };
}
