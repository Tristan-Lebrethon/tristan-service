document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const messageDiv = document.getElementById('message');

    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const telephone = document.getElementById('telephone').value;
    const service = document.getElementById('service').value;
    const demande = document.getElementById('demande').value;

    // Validation
    if (!nom || !email || !service) {
        messageDiv.textContent = '❌ Veuillez remplir tous les champs requis.';
        messageDiv.style.color = '#ff6b6b';
        return;
    }

    // Désactiver le bouton pendant l'envoi
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ Envoi en cours...';
    messageDiv.textContent = '';

    try {
        // Envoyer à Formspree
        const response = await fetch('https://formspree.io/f/mwpezowj', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nom: nom,
                email: email,
                telephone: telephone,
                service: service,
                demande: demande
            })
        });

        if (response.ok) {
            messageDiv.textContent = '✅ Devis envoyé avec succès ! Nous vous recontacterons bientôt.';
            messageDiv.style.color = '#51cf66';
            
            // Réinitialiser le formulaire
            document.getElementById('contactForm').reset();
            
            // Remettre le bouton à l'état normal après 3 secondes
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Envoyer ma demande';
                messageDiv.textContent = '';
            }, 3000);
        } else {
            messageDiv.textContent = '❌ Erreur lors de l\'envoi. Veuillez réessayer.';
            messageDiv.style.color = '#ff6b6b';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer ma demande';
        }
    } catch (error) {
        console.error('Erreur:', error);
        messageDiv.textContent = '❌ Erreur de connexion. Veuillez réessayer.';
        messageDiv.style.color = '#ff6b6b';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer ma demande';
    }
});
