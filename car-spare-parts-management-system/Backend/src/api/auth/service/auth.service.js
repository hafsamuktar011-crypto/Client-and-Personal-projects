import bcrypt from "bcrypt"

export const registerService = async (userData) => {
    const { name, email, password, role } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);
    // Here you would typically save the user to the database
    return { name, email, password: hashedPassword, role };
};