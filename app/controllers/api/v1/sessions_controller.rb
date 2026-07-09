class Api::V1::SessionsController < Api::V1::BaseController
  skip_before_action :authenticate_request, only: :create

  def create
    user = User.find_by(email: params[:email].to_s.downcase)

    if user&.authenticate(params[:password].to_s)
      token = JsonWebToken.encode(user_id: user.id)
      roles = user.roles.pluck(:name).map { |name| name.to_s.downcase.strip }
      render json: {
        token: token,
        user: {
          id: user.id,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          status: user.status,
          #roles: roles,
          #primary_role: roles.first,
          login_type: roles.include?("admin") ? "admin" : "client"
        }
      }, status: :ok
    else
      render_error("Invalid email or password", status: :unauthorized)
    end
  end
end
