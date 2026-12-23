// notification-system.js
class NotificationSystem {
    constructor(options = {}) {
        this.options = {
            soundUrl: options.soundUrl || "/sounds/notification.mp3",
            enableSound: options.enableSound !== false,
            enableBrowserNotifications:
                options.enableBrowserNotifications !== false,
            maxNotifications: options.maxNotifications || 5,
            autoHide: options.autoHide !== false,
            autoHideDelay: options.autoHideDelay || 5000,
            ...options,
        };

        this.notifications = [];
        this.sound = null;
        this.init();
    }

    async init() {
        // Crear contenedor de notificaciones
        this.createNotificationContainer();

        // Precargar sonido
        if (this.options.enableSound) {
            this.loadSound();
        }

        // Solicitar permisos para notificaciones del navegador
        if (this.options.enableBrowserNotifications) {
            await this.requestBrowserPermission();
        }

        // Configurar MQTT para notificaciones en tiempo real
        this.setupMqtt();

        // Cargar notificaciones existentes
        this.loadExistingNotifications();
    }

    createNotificationContainer() {
        if (document.getElementById("notification-container")) return;

        const container = document.createElement("div");
        container.id = "notification-container";
        container.className = "notification-container";
        container.innerHTML = `
            <style>
                .notification-container {
                    position: fixed;
                    top: 25px;
                    right: 20px;
                    z-index: 9999;
                    max-width: 400px;
                    pointer-events: none;
                }

                .notification {
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    margin-bottom: 12px;
                    padding: 16px;
                    border-left: 4px solid #3b82f6;
                    transform: translateX(100%);
                    transition: transform 0.3s ease, opacity 0.3s ease;
                    pointer-events: auto;
                    position: relative;
                    max-width: 100%;
                    word-wrap: break-word;
                }

                .notification.show {
                    transform: translateX(0);
                }

                .notification.info { border-left-color: #3b82f6; }
                .notification.success { border-left-color: #10b981; }
                .notification.warning { border-left-color: #f59e0b; }
                .notification.error { border-left-color: #ef4444; }

                .notification-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 8px;
                }

                .notification-title {
                    font-weight: 600;
                    font-size: 14px;
                    color: #1f2937;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .notification-close {
                    background: none;
                    border: none;
                    font-size: 18px;
                    cursor: pointer;
                    color: #6b7280;
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .notification-close:hover {
                    color: #b6bbc2ff;
                }

                .notification-message {
                    font-size: 13px;
                    color: #b6bbc2ff;
                    line-height: 1.4;
                }

                .notification-icon {
                    width: 16px;
                    height: 16px;
                    flex-shrink: 0;
                }

                .notification-actions {
                    margin-top: 12px;
                    display: flex;
                    gap: 8px;
                }

                .notification-action {
                    padding: 6px 12px;
                    border: 1px solid #d1d5db;
                    border-radius: 4px;
                    background: white;
                    font-size: 12px;
                    cursor: pointer;
                    transition: background-color 0.2s;
                }

                .notification-action:hover {
                    background-color: #f9fafb;
                }

                .notification-action.primary {
                    background-color: #3b82f6;
                    color: white;
                    border-color: #3b82f6;
                }

                .notification-action.primary:hover {
                    background-color: #2563eb;
                }

                .notification-bell {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #3b82f6;
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    cursor: pointer;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                }

                .notification-badge {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    background: #ef4444;
                    color: white;
                    border-radius: 50%;
                    width: 20px;
                    height: 20px;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                }

                @media (max-width: 480px) {
                    .notification-container {
                        left: 10px;
                        right: 10px;
                        top: 10px;
                        max-width: none;
                    }

                    .notification {
                        margin-bottom: 8px;
                        padding: 12px;
                    }
                }
            </style>
        `;
        document.body.appendChild(container);
    }

    loadSound() {
        if (!this.options.soundUrl) return;

        this.sound = new Audio(this.options.soundUrl);
        this.sound.preload = "auto";
        this.sound.volume = 0.5;
    }

    async requestBrowserPermission() {
        if (!("Notification" in window)) {
            console.warn("Este navegador no soporta notificaciones");
            return false;
        }

        if (Notification.permission === "granted") {
            return true;
        }

        if (Notification.permission !== "denied") {
            const permission = await Notification.requestPermission();
            return permission === "granted";
        }

        return false;
    }

    setupMqtt() {
        // Verificar que la configuración MQTT esté disponible
        if (!window.MqttConfig || !window.mqtt) {
            console.warn('MQTT no configurado, usando solo polling');
            this.startPolling();
            return;
        }

        const topic = `${window.MqttConfig.topicPrefix}/user/${window.Laravel.user.id}`;
        console.log('Conectando a MQTT, topic:', topic);

        const options = {
            username: window.MqttConfig.username,
            password: window.MqttConfig.password,
            clientId: 'cetigroup-web-' + window.Laravel.user.id + '-' + Date.now(),
            clean: true,
            reconnectPeriod: 5000,
            connectTimeout: 10000
        };

        try {
            this.mqttClient = mqtt.connect(window.MqttConfig.broker, options);

            this.mqttClient.on('connect', () => {
                console.log('MQTT conectado exitosamente');
                this.mqttClient.subscribe(topic, (err) => {
                    if (err) {
                        console.error('Error al suscribirse al topic:', err);
                    } else {
                        console.log('Suscrito al topic:', topic);
                    }
                });
            });

            this.mqttClient.on('message', (receivedTopic, message) => {
                try {
                    const data = JSON.parse(message.toString());
                    console.log('Notificación MQTT recibida:', data);
                    this.handleIncomingNotification(data);
                } catch (e) {
                    console.error('Error parseando mensaje MQTT:', e);
                }
            });

            this.mqttClient.on('error', (err) => {
                console.error('Error MQTT:', err);
            });

            this.mqttClient.on('close', () => {
                console.log('Conexión MQTT cerrada');
            });

            this.mqttClient.on('reconnect', () => {
                console.log('Reconectando a MQTT...');
            });

        } catch (error) {
            console.error('Error inicializando MQTT:', error);
        }

        // Polling como respaldo
        this.startPolling();
    }

    startPolling() {
        setInterval(() => {
            this.checkForNewNotifications();
        }, 60000); // Cada 60 segundos
    }

    async checkForNewNotifications() {
        try {
            const response = await fetch("/notifications?limit=5", {
                headers: {
                    Authorization: `Bearer ${this.getAuthToken()}`,
                    Accept: "application/json",
                },
            });

            if (response.ok) {
                const data = await response.json();
                this.updateNotificationBadge(data.unread_count);
            }
        } catch (error) {
            console.error("Error checking notifications:", error);
        }
    }

    async loadExistingNotifications() {
        try {
            const response = await fetch("/notifications/unread-count", {
                headers: {
                    Authorization: `Bearer ${this.getAuthToken()}`,
                    Accept: "application/json",
                },
            });

            if (response.ok) {
                const data = await response.json();
                this.updateNotificationBadge(data.count);
            }
        } catch (error) {
            console.error("Error loading notifications:", error);
        }
    }

    handleIncomingNotification(notificationData) {
        // Mostrar notificación visual
        this.showNotToast(notificationData);

        // Reproducir sonido si está habilitado
        if (notificationData.sound_enabled && this.options.enableSound) {
            this.playSound();
        }

        // Mostrar notificación del navegador
        if (
            notificationData.browser_notification &&
            this.options.enableBrowserNotifications
        ) {
            this.showBrowserNotification(notificationData);
        }

        // Actualizar contador
        this.updateNotificationBadge();
    }

    showNotification(data) {
        const container = document.getElementById("notification-container");
        if (!container) return;

        // Limitar número de notificaciones visibles
        const existingNotifications =
            container.querySelectorAll(".notification");
        if (existingNotifications.length >= this.options.maxNotifications) {
            existingNotifications[0].remove();
        }

        const notification = document.createElement("div");
        notification.className = `notification ${data.type}`;
        notification.dataset.id = data.id;

        notification.innerHTML = `
            <div class="notification-header">
                <div class="notification-title">
                    ${this.getIcon(data.icon, data.type)}
                    ${data.title}
                </div>
                <button class="notification-close" onclick="notificationSystem.closeNotification(${
                    data.id
                })">&times;</button>
            </div>
            <div class="notification-message">${data.message}</div>
            <div class="notification-actions">
                <button class="notification-action primary" onclick="notificationSystem.markAsRead(${
                    data.id
                })">
                Marcar como leída
                </button>
                <a href="/${data.data.area}/${data.data.id}"
                    onclick="notificationSystem.markAsRead(${
                        data.id
                    })">Ver más</a>
            </div>
        `;

        container.appendChild(notification);

        // Animar entrada
        setTimeout(() => {
            notification.classList.add("show");
        }, 10);

        // Auto-ocultar si está habilitado
        if (this.options.autoHide) {
            setTimeout(() => {
                this.closeNotification(data.id);
            }, this.options.autoHideDelay);
        }

        this.notifications.push(data);
    }

    showNotToast(data) {
        const toast = document.createElement("div");
        toast.className = "position-fixed bottom-0 end-0 p-3";
        toast.style.zIndex = "5";
        console.log(data);

        toast.innerHTML = `
            <div class="toast show" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="toast-header bg-success text-white">
                    <strong class="me-auto">${this.getIcon(
                        data.icon,
                        data.type
                    )}
                    ${data.title}
                    </strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div class="toast-body">
                    ${data.message}
                    <br>
                    <a href="#!" data-bs-dismiss="toast" aria-label="Close" onclick="notificationSystem.markAsRead(${
                        data.id
                    })"><i class="bi bi-check"></i>Marcar como leída</a> |
                    <a href="/${data.data.area}/${
            data.data.id
        }" onclick="notificationSystem.markAsRead(${data.id})">Ver más</a>
                </div>
            </div>
        `;
        document.body.appendChild(toast);

        setTimeout(() => {
            const toastElement = new bootstrap.Toast(
                toast.querySelector(".toast")
            );
            toastElement.hide();
        }, 9000);

        this.notifications.push(data);
    }

    async showBrowserNotification(data) {
        if (Notification.permission !== "granted") return;

        const notification = new Notification(data.title, {
            body: data.message,
            tag: `notification-${data.id}`,
            requireInteraction: false,
        });

        notification.onclick = () => {
            window.focus();
            this.markAsRead(data.id);
            notification.close();
        };

        // Auto-cerrar después de 5 segundos
        setTimeout(() => {
            notification.close();
        }, 5000);
    }

    playSound() {
        if (this.sound) {
            this.sound.currentTime = 0;
            this.sound.play().catch((e) => {
                console.warn("No se pudo reproducir el sonido:", e);
            });
        }
    }

    /*  async closeNotification(id) {
        const notification = document.querySelector(`[data-id="${id}"]`);
        if (notification) {
            notification.style.transform = "translateX(100%)";
            notification.style.opacity = "0";

            setTimeout(() => {
                notification.remove();
            }, 300);
        }

        // Remover de la lista
        this.notifications = this.notifications.filter((n) => n.id !== id);
    } */

    async markAsRead(id) {
        try {
            const response = await fetch(`/notifications/${id}/read`, {
                method: "POST",
                headers: {
                    "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr(
                        "content"
                    ),
                },
            });

            if (response.ok) {
                //this.closeNotification(id);
                this.updateNotificationBadge();
            }
        } catch (error) {
            console.error("Error marking notification as read:", error);
        }
    }

    async markAllAsRead() {
        try {
            const response = await fetch("/notifications/mark-all-read", {
                method: "POST",
                headers: {
                    "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr(
                        "content"
                    ),
                },
            });

            if (response.ok) {
                // Cerrar todas las notificaciones visibles
                const notifications =
                    document.querySelectorAll(".notification");
                notifications.forEach((notification) => {
                    const id = notification.dataset.id;
                    this.closeNotification(id);
                });

                this.updateNotificationBadge(0);
                location.reload();
            }
        } catch (error) {
            console.error("Error marking all notifications as read:", error);
        }
    }

    updateNotificationBadge(count = null) {
        if (count === null) {
            this.checkForNewNotifications();
            return;
        }

        // Buscar el badge del navbar (id="notifyDot")
        let badge = document.getElementById("notifyDot");

        if (!badge) {
            badge = document.querySelector(".notification-badge");
        }

        if (badge) {
            if (count > 0) {
                badge.textContent = count > 99 ? "99+" : count;
                badge.style.display = "flex";
                badge.classList.add("bg-danger");
            } else {
                badge.textContent = "";
                badge.style.display = "none";
            }
        }
    }

    getIcon(iconName, type) {
        const icons = {
            "check-circle": "✓",
            "exclamation-triangle": "⚠",
            "x-circle": "✗",
            bell: "🔔",
            info: "ℹ",
        };

        const typeIcons = {
            success: "✓",
            warning: "⚠",
            error: "✗",
            info: "ℹ",
        };

        return `<span class="notification-icon">${
            icons[iconName] || typeIcons[type] || "🔔"
        }</span>`;
    }

    getAuthToken() {
        // Obtener token de autenticación
        const token = document
            .querySelector('meta[name="csrf-token"]')
            ?.getAttribute("content");
        return token || localStorage.getItem("auth_token") || "";
    }

    // Método para enviar notificación de prueba
    async sendTestNotification() {
        try {
            const response = await fetch("/notifications/send", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${this.getAuthToken()}`,
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    user_id: window.Laravel?.user?.id || 1,
                    title: "Notificación de prueba",
                    message: "Esta es una notificación de prueba del sistema",
                    type: "info",
                }),
            });

            if (response.ok) {
                console.log("Notificación de prueba enviada");
            }
        } catch (error) {
            console.error("Error sending test notification:", error);
        }
    }
}

// Inicializar el sistema de notificaciones
const notificationSystem = new NotificationSystem({
    soundUrl: "/sound/notification.mp3",
    enableSound: true,
    enableBrowserNotifications: true,
    autoHide: true,
    autoHideDelay: 7000,
});

// Función global para crear notificaciones desde anywhere
window.notify = function (title, message, type = "info", options = {}) {
    console.log("Notificacion nueva");

    notificationSystem.handleIncomingNotification({
        id: Date.now(),
        title,
        message,
        type,
        icon: options.icon || null,
        sound_enabled: options.sound !== false,
        browser_notification: options.browser !== false,
        ...options,
    });
};

/* // Crear botón de notificaciones (opcional)
document.addEventListener("DOMContentLoaded", function () {
    const bellButton = document.createElement("button");
    bellButton.className = "notification-bell";
    bellButton.innerHTML = "🔔";
    bellButton.title = "Ver notificaciones";

    bellButton.addEventListener("click", function () {
        // Aquí puedes abrir un panel con todas las notificaciones
        notificationSystem.loadExistingNotifications();
    });

    document.body.appendChild(bellButton);
}); */

// Exportar para uso global
window.NotificationSystem = NotificationSystem;
window.notificationSystem = notificationSystem;
