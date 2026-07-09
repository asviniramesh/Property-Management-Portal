class Api::V1::UnitTypesController < Api::V1::BaseController
  before_action :require_admin!, except: %i[index show]

  def index
    scope = UnitType.where(unit_category_id: params[:unit_category_id]).order(created_at: :desc)
    records = paginate(scope)
    render_success(records, meta: pagination_meta(scope))
  end

  def show
    unit_type = UnitType.find(params[:id])
    render_success(unit_type)
  end

  def create
    unit_type = UnitType.create!(unit_type_params)
    render_success(unit_type, status: :created)
  end

  def update
    unit_type = UnitType.find(params[:id])
    unit_type.update!(unit_type_params)
    render_success(unit_type)
  end

  def destroy
    unit_type = UnitType.find(params[:id])
    unit_type.destroy!
    head :no_content
  end

  private

  def unit_type_params
    params.require(:unit_type).permit(:unit_category_id, :name)
  end
end
