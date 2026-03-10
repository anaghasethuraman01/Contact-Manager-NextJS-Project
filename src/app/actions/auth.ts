"use server";

import axios from "axios";
import { redirect } from "next/navigation";
import { UserType } from "../_types/user";
import { deleteSession, setSession } from "../_lib/session";

const API_URL = "http://localhost:3001";
export const loginAction = async (formdata: FormData) => {
	const email = formdata.get("email")?.toString();
	const password = formdata.get("password")?.toString();
	try {
		console.log("URL", `${API_URL}/users?email=${email}&password=${password}`);
		const response = await axios.get(
			`${API_URL}/users?email=${email}&password=${password}`,
		);
		console.log("response", response);
		const user: UserType = response.data[0];
		console.log("response", user);
		if (!user) throw new Error("Invalid credentials");
		await setSession({ name: user.name, email: user.email, id: user.id });
		//set user in the cookies - TODO
		// //
		// console.log("logged in");
	} catch (error) {
		throw new Error("Failed to login");
	}

	redirect("/contact");
};
export const logoutAction = async () => {
	await deleteSession();
	redirect("/login");
};
