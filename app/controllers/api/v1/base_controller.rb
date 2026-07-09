class Api::V1::BaseController < ApplicationController
  skip_before_action :verify_authenticity_token
  before_action :set_default_format
  before_action :authenticate_request

  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found
  rescue_from ActiveRecord::RecordInvalid, with: :render_unprocessable_entity
  rescue_from JWT::DecodeError, with: :render_invalid_token

  private

  def set_default_format
    request.format = :json if request.format == :html
  end

  def render_success(data, status: :ok, meta: nil)
    payload = { data: serialize_payload(data) }
    payload[:meta] = meta if meta.present?
    render json: payload, status: status
  end

  def render_error(message, status: :unprocessable_entity, errors: nil)
    payload = { error: message }
    payload[:errors] = errors if errors.present?
    render json: payload, status: status
  end

  def render_forbidden(message = "You are not authorized to perform this action")
    render_error(message, status: :forbidden)
  end

  def render_invalid_token(_exception)
    render_error("Invalid or expired token", status: :unauthorized)
  end

  def render_not_found(exception)
    render_error(exception.message, status: :not_found)
  end

  def render_unprocessable_entity(exception)
    render_error("Validation failed", status: :unprocessable_entity, errors: exception.record.errors.full_messages)
  end

  def serialize_payload(data)
    if data.respond_to?(:to_ary)
      data.map { |record| record.as_json }
    else
      data.as_json
    end
  end

  def page
    [[params.fetch(:page, 1).to_i, 1].max, 1_000_000].min
  end

  def per_page
    [[params.fetch(:per_page, 20).to_i, 1].max, 100].min
  end

  def paginate(scope)
    scope.limit(per_page).offset((page - 1) * per_page)
  end

  def pagination_meta(scope)
    {
      count: scope.count,
      page: page,
      per_page: per_page
    }
  end

  def authenticate_request
    header = request.headers["Authorization"]
    token = header.to_s[/Bearer\s+(\S+)/, 1]
    return render_error("Authentication token is missing", status: :unauthorized) if token.blank?

    payload = JsonWebToken.decode(token)
    @current_user = User.find_by(id: payload["user_id"])
    return render_error("Authentication token is invalid", status: :unauthorized) if @current_user.nil?
  rescue JWT::DecodeError
    render_error("Authentication token is invalid", status: :unauthorized)
  end

  def current_user
    @current_user
  end

  def current_user_role_names
    @current_user_role_names ||= current_user.roles.pluck(:name).map { |name| name.to_s.downcase.strip }
  end

  def admin_user?
    current_user_role_names.include?("admin")
  end

  def client_user?
    current_user_role_names.include?("client")
  end

  def require_admin!
    return if admin_user?

    render_forbidden("Admin access is required")
  end

  def require_any_role!(*allowed_roles)
    normalized_allowed_roles = allowed_roles.flatten.compact.map { |role| role.to_s.downcase.strip }
    return if (current_user_role_names & normalized_allowed_roles).any?

    render_forbidden("You do not have permission to access this resource")
  end

  def authorize_owner_or_admin!(owner_id)
    return if admin_user? || owner_id.to_i == current_user.id

    render_forbidden("You can only access your own data")
  end
end
