const img = document.getElementById('autoFloatImg');
        let floatLeft = true;

        setInterval(() => {
            if (floatLeft) {
                img.classList.remove('float-left');
                img.classList.add('float-right');
            } else {
                img.classList.remove('float-right');
                img.classList.add('float-left');
            }
            floatLeft = !floatLeft;
        }, 1000);