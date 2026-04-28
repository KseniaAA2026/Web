from django.http import HttpResponse, JsonResponse


def index(request):
    return HttpResponse("""
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Django Service</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 40px;
                    background: #f6f8fa;
                }
                .card {
                    max-width: 700px;
                    padding: 30px;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                }
                h1 {
                    color: #0d6efd;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Python сервіс: Django</h1>
                <p>Django успішно запущено в Docker-контейнері.</p>
                <p>Це частина лабораторної роботи backend-labs-1.</p>
            </div>
        </body>
        </html>
    """)


def health(request):
    return JsonResponse({
        "service": "python",
        "framework": "Django",
        "status": "ok"
    })
