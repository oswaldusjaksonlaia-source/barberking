class ApplicationController < ActionController::API
  rescue_from ActiveRecord::RecordNotFound,      with: :not_found
  rescue_from ActiveRecord::RecordInvalid,       with: :unprocessable_entity
  rescue_from ActionController::ParameterMissing, with: :bad_request

  private

  def authenticate_user!
    token = request.headers["Authorization"]&.split(" ")&.last
    return render json: { error: "Unauthorized" }, status: :unauthorized if token.nil?

    payload = JwtService.decode(token)
    @current_user = User.find(payload["user_id"])
  rescue JWT::DecodeError, ActiveRecord::RecordNotFound
    render json: { error: "Unauthorized" }, status: :unauthorized
  end

  def current_user
    @current_user
  end

  def not_found(e)
    render json: { error: "Not found", message: e.message }, status: :not_found
  end

  def unprocessable_entity(e)
    render json: { error: "Validation failed", details: e.record.errors.full_messages }, status: :unprocessable_entity
  end

  def bad_request(e)
    render json: { error: "Bad request", message: e.message }, status: :bad_request
  end
end
