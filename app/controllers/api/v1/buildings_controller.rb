class Api::V1::BuildingsController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = Building.where(property_id: params[:property_id]).order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    building = Building.find(params[:id])
    render_success(building)
  end

  def create
    building = Building.create!(building_params)
    render_success(building, status: :created)
  end

  def update
    building = Building.find(params[:id])
    building.update!(building_params)
    render_success(building)
  end

  def destroy
    building = Building.find(params[:id])
    building.destroy!
    head :no_content
  end

  private

  def building_params
    params.require(:building).permit(:property_id, :name, :building_code, :description, :status)
  end
end
