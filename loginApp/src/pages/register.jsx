import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export default function Register(onLogin) {
    let { register, handleSubmit, watch, formState: { errors } } = useForm();
    let contra = watch("contrasena");
    let navigate = useNavigate();

    
    onLogin();
    let onSubmited = async (data) => {
        console.log("Datos del formulario");
        console.log(data);
        try {
            let respuesta = await axios.post("http://localhost/loginApi/register", data);
            alert(respuesta.data.nombre);
            
            onLogin(); 
            navigate("/login"); 
            console.log("Respuesta del servidor");
            console.log(respuesta.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-sm-8">
                        <h1 className='text-center text-primary my-5'>Formulario de Registro</h1>
                    </div>
                    <div className="col-sm-8">
                        <form onSubmit={handleSubmit(onSubmited)} className='bg-body-secondary p-3 rounded'>
                            <div className="mb-3">
                                <label className="form-label">Nombre</label>
                                <input type="text"{...register("nombre", {required: true})} className="form-control" />
                                { errors.nombre && <p className='text-danger'>Debes escribir un nombre de usuario</p> }
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email address</label>
                                <input type="email"{...register("correo", {required: true})} className="form-control" />
                                { errors.correo && <p className='text-danger'>Debes escribir un correo</p> }
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input type="password" {...register("contrasena", {required: true})} className="form-" />
                                {errors.contrasena && <p className='text-danger'>La contraseña es obligatoria</p> }
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Confirmar Password</label>
                                <input type="password" {...register("confirmar_contrasena", 
                                {required: "Por favor digita una contraseña",
                                 validate: value => value === contra || "Las contraseñas no coinciden"
                                })
                                } className="form-" />
                                {errors.confirmar_contrasena && <p className='text-danger'>{errors.confirmar_contrasena.message}</p> }
                            </div>
                            <div className="mb-3 form-check">
                                <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                                <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                            </div>
                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
