class Api::V1::UnitsController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = Unit.where(building_id: params[:building_id]).order(:name)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    unit = Unit.find(params[:id])
    render_success(unit)
  end

  def create
    unit = Unit.create!(unit_params)
    render_success(unit, status: :created)
  end

  def update
    unit = Unit.find(params[:id])
    unit.update!(unit_params)
    render_success(unit)
  end

  def destroy
    unit = Unit.find(params[:id])
    unit.destroy!
    head :no_content
  end

  private

  def unit_params
    params.require(:unit).permit(:building_id, :floor_id, :unit_type_id, :parent_id, :name, :unit_price, :capacity, :booking_duration, :status, :is_bookable)
  end
end
