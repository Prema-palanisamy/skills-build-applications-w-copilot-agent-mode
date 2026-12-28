from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_endpoint_returns_api_metadata() -> None:
    # Arrange
    expected_body = {
        "message": "Octofit API is running",
        "health": "/api/health",
    }

    # Act
    response = client.get("/")

    # Assert
    assert response.status_code == 200
    assert response.json() == expected_body


def test_health_endpoint_returns_ok_status() -> None:
    # Arrange
    expected_body = {"status": "ok"}

    # Act
    response = client.get("/api/health")

    # Assert
    assert response.status_code == 200
    assert response.json() == expected_body
