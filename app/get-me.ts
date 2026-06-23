"use server";

import { get } from "./common/util/fetch";

export default async function geMe() {
  return get("users/me");
}
