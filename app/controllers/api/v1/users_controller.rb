class Api::V1::UsersController < Api::V1::BaseController
  before_action :require_admin!, only: %i[index create destroy]
  before_action :set_user, only: %i[show update destroy]
  before_action :authorize_user_access!, only: %i[show update]

  def index
    scope = User.order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    render_success(@user)
  end

  def create
    user = User.create!(user_params)
    render_success(user, status: :created)
  end

  def update
    @user.update!(user_params)
    render_success(@user)
  end

  def destroy
    @user.destroy!
    head :no_content
  end

  private

  def user_params
    permitted = %i[first_name last_name email phone password status]
    permitted.delete(:status) unless admin_user?
    params.require(:user).permit(*permitted)
  end

  def set_user
    @user = User.find(params[:id])
  end

  def authorize_user_access!
    authorize_owner_or_admin!(@user.id)
  end
end
