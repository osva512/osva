// Cambiar mi foto al elegirla
document.getElementById('cambiarMiFoto').addEventListener('change', function(e){
  const archivo = e.target.files[0];
  if(archivo){
    document.getElementById('miFoto').src = URL.createObjectURL(archivo);
  }
});

// Guardar lo que escribes sobre ti
document.getElementById('sobreMi').addEventListener('input', function(){
  console.log('Escribiendo sobre mi:', this.value);
});