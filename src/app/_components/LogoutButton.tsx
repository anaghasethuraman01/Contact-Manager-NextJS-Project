"use client";
import React from "react";
import { logoutAction } from "../actions/auth";

export default function LogoutButton() {
	const handleLogout = async () => {
		await logoutAction();
	};
	return (
		<div>
			<button onClick={handleLogout}>Logout</button>
		</div>
	);
}
