import { useCallback, useState } from "react"
import Button from "../components/Button"
import Input from "../components/Input"
import { useNavigate } from "react-router-dom"
import { AlertTriangle } from "lucide-react"

export default function LoginPage() {
    const [form, setForm] = useState({ login: "", password: "" })
    const [errorMessage, setErrorMessage] = useState("")
    const navigate = useNavigate()

    const handleChange = useCallback((e: any) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errorMessage) setErrorMessage("")
    }, [errorMessage])

    const handleSubmit = useCallback(
        (e: any) => {
            e.preventDefault()

            if (!form.login || !form.password) {
                setErrorMessage("Por favor, preencha todos os campos para continuar.")
                return
            }

            navigate("/home")
        },
        [form, navigate]
    )

    return (
        <div className="min-h-dvh bg-gray-400 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6 w-[330px]">
                <h1 className="text-3xl font-semibold tracking-wider">AEROCODE</h1>

                {errorMessage && (
                    <div className="flex items-center gap-2 p-3 rounded-xl w-full text-sm font-medium bg-red-100 text-red-700">
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                        <span>{errorMessage}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
                    <Input
                        label="Login"
                        type="text"
                        name="login"
                        value={form.login}
                        onChange={handleChange}
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <Button text="Entrar" type="submit" />
                </form>
            </div>
        </div>
    )
}
