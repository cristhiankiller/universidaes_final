const form = document.getElementById("userForm");
const userInp = document.getElementById("usuario");
const passInp = document.getElementById("password");
const listaUI = document.getElementById("listaUsuarios");
const mensaje = document.getElementById("mensaje");
const btnSugerir = document.getElementById("btnSugerir");

const obtenerUsuarios = () => {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
};

const guardarUsuarios = (usuarios) => {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
};

const validarUsuario = (user) => user.length >= 5;

const validarPassword = (pass) =>
    /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(pass);

const mostrarUsuarios = () => {
    const usuarios = obtenerUsuarios();
    listaUI.innerHTML = "";

    usuarios.forEach(u => {
        const li = document.createElement("li");
        li.innerHTML = `
            👤 <strong>${u.usuario}</strong><br>
            <small>${u.fecha}</small><br>
            <button onclick="eliminarUsuario(${u.id})">Eliminar</button>
        `;
        listaUI.appendChild(li);
    });
};

const eliminarUsuario = (id) => {
    let usuarios = obtenerUsuarios();
    usuarios = usuarios.filter(u => u.id !== id);
    guardarUsuarios(usuarios);
    mostrarUsuarios();
};

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = userInp.value.trim();
    const pass = passInp.value.trim();
    let usuarios = obtenerUsuarios();

    mensaje.className = "";
    mensaje.textContent = "";

    if (!validarUsuario(user)) {
        mensaje.textContent = "El usuario debe tener mínimo 5 caracteres.";
        mensaje.classList.add("error");
        return;
    }

    if (!validarPassword(pass)) {
        mensaje.textContent = "La contraseña necesita 8 caracteres, 1 número y 1 mayúscula.";
        mensaje.classList.add("error");
        return;
    }

    const existente = usuarios.find(u => u.usuario === user);

    if (existente) {
        if (existente.password === pass) {
            mensaje.textContent = "Inicio de sesión exitoso 🎉";
            mensaje.classList.add("success");

            // ✅ GUARDAR SESIÓN
            localStorage.setItem("usuarioActivo", user);

            // ✅ REDIRECCIÓN
            setTimeout(() => {
                window.location.href = "universidades.html";
            }, 1000);

        } else {
            mensaje.textContent = "Contraseña incorrecta.";
            mensaje.classList.add("error");
            return;
        }
    } else {
        const nuevo = {
            id: Date.now(),
            usuario: user,
            password: pass,
            fecha: new Date().toLocaleString()
        };

        usuarios.push(nuevo);
        guardarUsuarios(usuarios);

        mensaje.textContent = "Usuario registrado correctamente ✅";
        mensaje.classList.add("success");

        // ✅ GUARDAR SESIÓN AUTOMÁTICA AL REGISTRARSE
        localStorage.setItem("usuarioActivo", user);

        setTimeout(() => {
            window.location.href = "universidades.html";
        }, 1000);
    }

    mostrarUsuarios();
    form.reset();
});

const obtenerSugerencia = () => {
    mensaje.textContent = "Cargando...";
    mensaje.className = "";

    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(res => {
            if (!res.ok) throw new Error("Error");
            return res.json();
        })
        .then(data => {
            userInp.value = data.username;
            mensaje.textContent = "Usuario sugerido correctamente";
            mensaje.classList.add("success");
        })
        .catch(() => {
            mensaje.textContent = "Error al cargar sugerencia";
            mensaje.classList.add("error");
        });
};

btnSugerir.addEventListener("click", obtenerSugerencia);

mostrarUsuarios();