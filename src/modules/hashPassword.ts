import bcrypt from "bcrypt"
const saltRounds = 10;
async function hash_password(password: string): Promise<string> {
    const hash = await bcrypt.hash(password, saltRounds);
    return hash;
}
async function verified_password(password: string, myHash: string): Promise<boolean> {
    const hash = await bcrypt.compare(password, myHash);
    return hash;
}
export { hash_password, verified_password }